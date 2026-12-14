const SUPABASE_URL = "https://qyvsgnpbtcztnikccfar.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_VHKLHhTzd0vWm9IxLPypeg_rS7zojU7";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
        realtime: {
            // Mantiene viva la conexion con la pestana en segundo plano
            worker: true,
            // Si la conexion se cae, se vuelve a conectar
            heartbeatCallback: function (status) {
                if (status === "disconnected" || status === "timeout") {
                    supabaseClient.realtime.connect();
                }
            }
        }
    }
);