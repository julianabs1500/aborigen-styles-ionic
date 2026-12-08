import * as admin from "firebase-admin";
import { onRequest } from "firebase-functions/v2/https";
import * as express from "express";
import * as cors from "cors";

// Importamos usando la sintaxis compatible con CommonJS sin tocar el tsconfig
import Stripe = require('stripe');

// Importamos explícitamente el espacio de nombres v1 para los Triggers tradicionales
import { firestore as firestoreFunctions } from "firebase-functions/v1";

// 1. Inicialización segura de Firebase Admin
if (!admin.apps.length) {
    admin.initializeApp();
}
const firestore = admin.firestore();
const uiAdmin = "RhlGSCp3lTZAYeyqqx3XVE9X7Mw2";

// 3. Interfaces para el tipado estricto del Carrito / Pedido
interface IVariante {
  talla: string;
  cantidad: number;
}

interface IProductoDetalle {
  name: string;
  price: number;
  description?: string;
  image?: string[];
}

interface ICartItem {
  producto: IProductoDetalle;
  cantidad: IVariante[];
}

// 4. Inicialización de Express
const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

// === ENDPOINT PRINCIPAL DE PAGO ===
app.post('/checkout', async (req: any, res: any) => {
  try {
    console.log("Petición recibida en /checkout con éxito.");

    // Inicializamos Stripe aquí adentro, donde process.env.STRIPE_SECRET_KEY ya estará inyectado por Google Cloud
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: '2023-10-16' as any
    });

    // Validamos que la estructura inicial exista
    if (!req.body || !req.body.items || !req.body.items.productos) {
      return res.status(400).json({ error: "Estructura inválida: Falta 'items.productos'" });
    }

    const productos = req.body.items.productos;
    const lineItems: any[] = [];

    // Normalizamos el input para el bucle
    const productosArray: ICartItem[] = Array.isArray(productos) ? productos : [productos];

    productosArray.forEach((item: ICartItem) => {
      if (item && item.producto && Array.isArray(item.cantidad)) {
        item.cantidad.forEach((variante: IVariante) => {
          lineItems.push({
            price_data: {
              currency: 'eur',
              unit_amount: Math.round(Number(item.producto.price) * 100), // Pasamos a céntimos
              product_data: {
                name: `${item.producto.name} (${(variante.talla || 'Única').toUpperCase()})`,
                description: item.producto.description || '',
              },
            },
            quantity: Number(variante.cantidad) || 1,
          });
        });
      }
    });

    if (lineItems.length === 0) {
      return res.status(400).json({ error: "No se procesaron artículos válidos para generar el pago." });
    }

    const YOUR_DOMAIN = 'https://aborigenstyles.com';

    // Creamos la sesión oficial de redirección de Stripe
    const session = await stripe.checkout.sessions.create({
      line_items: lineItems,
      mode: 'payment',
      success_url: `${YOUR_DOMAIN}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${YOUR_DOMAIN}/cancel`,
    });

    return res.status(200).json(session);

  } catch (error: any) {
    console.error("Error crítico en la pasarela Stripe:", error);
    return res.status(500).json({ error: error.message });
  }
});

// Exportación v2 de la API de Express (🔒 Con acceso explícito al secreto)
export const api = onRequest({ cors: true, secrets: ["STRIPE_SECRET_KEY"] }, app);


// 5. Función auxiliar interna para enviar notificaciones Push (FCM)
const sendNotification = (notificacion: { data: any, token: string[], notification: any }): Promise<boolean> => {
    console.log('Procesando push notification:', notificacion);
    return new Promise((resolve) => {
        // Adaptamos los tokens al formato requerido por sendEachForMulticast
        const messages = notificacion.token.map((tokenStr) => ({
            token: tokenStr,
            data: notificacion.data,
            notification: notificacion.notification,
            android: {
                notification: {
                    icon: "ic_stat_name",
                    color: "#EB9234",
                }
            },
            apns: {
                payload: {
                    aps: {
                        sound: {
                            critical: true,
                            name: "default",
                            volume: 1
                        }
                    }
                }
            }
        }));

        // 🌟 SOLUCIÓN: Usamos el nuevo método estándar del SDK en lugar de sendMulticast
        admin.messaging().sendEach(messages)
            .then((response: any) => {
                if (response.failureCount) {
                    const failedTokens: string[] = [];
                    response.responses.forEach((resp: any, idx: number) => {
                        if (!resp.success) {
                            failedTokens.push(notificacion.token[idx]);
                        }
                    });
                    console.log("Tokens fallidos de la lista: " + failedTokens);
                } else {
                    console.log("Envío de notificaciones push exitoso");
                }
                resolve(true);
            })
            .catch((error: any) => {
                console.error("Error al despachar sendEach:", error);
                resolve(true);
            });
    });
};

// === TRIGGERS DE FIRESTORE ===

export const newPedido = firestoreFunctions
    .document("/users/{userId}/pedidos/{pedidoID}")
    .onCreate(async (snapshot: any) => {
        const pedido = snapshot.data();
        if (!pedido) return null;

        const path = `/users/${uiAdmin}`;
        const docInfo = await firestore.doc(path).get();
        const dataUser = docInfo.data();

        if (dataUser && dataUser["token"]) {
            const token = dataUser["token"];
            const registrationTokens = [token];
            const dataFcm = { enlace: "/pedidos" };

            const notificacion = {
                data: dataFcm,
                token: registrationTokens,
                notification: {
                    title: pedido["cliente"]?.["name"] || "Cliente Aborigen",
                    body: "Nuevo pedido de: " + (pedido["precioTotal"] || "")
                }
            };
            return sendNotification(notificacion);
        }
        return null;
    });

export const eventPedido = firestoreFunctions
    .document('/users/{userId}/pedidos/{pedidoId}')
    .onUpdate(async (change: any, context: any) => {
        const userUid = context.params.userId;
        const pedido = change.after.data();
        if (!pedido) return null;

        const dataFmc = { enlace: '/pedidos' };
        const path = '/users/' + userUid;
        const docInfo = await firestore.doc(path).get();
        const dataUser = docInfo.data();

        if (dataUser && dataUser.token) {
            const token = dataUser.token;
            const registrationTokens = [token];

            const notificacion = {
                data: dataFmc,
                token: registrationTokens,
                notification: {
                    title: 'Seguimiento de tu pedido',
                    body: `Tu pedido ha cambiado a estado: ${pedido.estado}`
                }
            };
            return sendNotification(notificacion);
        }
        return null;
    });
