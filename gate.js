const config = window.SYLF_CONFIG || {};

const supabaseReady =
    config.SUPABASE_URL &&
    config.SUPABASE_ANON_KEY &&
    window.supabase;

if (!supabaseReady) {
    throw new Error("Supabase configuration is missing.");
}

const db = window.supabase.createClient(
    config.SUPABASE_URL,
    config.SUPABASE_ANON_KEY
);

const resultBox = document.getElementById("scanResult");
const startButton = document.getElementById("startScanner");

let scanner = null;
let isProcessing = false;

function showResult(message, type = "info") {
    resultBox.textContent = message;
    resultBox.className = type;
}

async function processQRCode(decodedText) {
    if (isProcessing) return;

    isProcessing = true;
    showResult("Checking registration...", "info");

    try {
        let qrData;

        try {
            qrData = JSON.parse(decodedText);
        } catch {
            throw new Error("Invalid QR code.");
        }

        if (
            qrData.festival !== "SYLF" ||
            !qrData.registration_code
        ) {
            throw new Error("This QR code is not valid for SYLF.");
        }

        const code = qrData.registration_code;

        const { data: registration, error: registrationError } =
            await db
                .from("registrations")
                .select("id, registration_code, full_name, status")
                .eq("registration_code", code)
                .maybeSingle();

        if (registrationError) throw registrationError;

        if (!registration) {
            throw new Error("Registration not found.");
        }

        const { data: existingCheckin, error: checkError } =
            await db
                .from("gate_checkins")
                .select("id")
                .eq("registration_id", registration.id)
                .maybeSingle();

        if (checkError) throw checkError;

        if (existingCheckin) {
            showResult(
                "ALREADY CHECKED IN: " + registration.full_name,
                "error"
            );
            return;
        }

        const { error: insertError } = await db
            .from("gate_checkins")
            .insert({
                registration_id: registration.id,
                registration_code: registration.registration_code,
                checked_in_at: new Date().toISOString(),
                gate_name: "MAIN GATE"
            });

        if (insertError) throw insertError;

        showResult(
            "SUCCESS! ENTRY RECORDED: " + registration.full_name,
            "success"
        );

    } catch (error) {
        showResult("ERROR: " + error.message, "error");
    } finally {
        setTimeout(() => {
            isProcessing = false;
        }, 2000);
    }
}

startButton.addEventListener("click", async () => {
    if (scanner) return;

    scanner = new Html5Qrcode("reader");

    try {
        await scanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: 250 },
            processQRCode
        );

        showResult("Scanner is running. Scan a SYLF QR code.", "info");

    } catch (error) {
        scanner = null;
        showResult("Camera error: " + error.message, "error");
    }
});
