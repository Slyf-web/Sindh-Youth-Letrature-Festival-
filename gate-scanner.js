const supabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_ANON_KEY
);

const resultBox = document.getElementById("scanResult");
const startButton = document.getElementById("startScanner");

let scanner = null;
let isProcessing = false;

function showResult(message, type = "info") {
    resultBox.textContent = message;
    resultBox.className = type;
}

async function verifyQR(decodedText) {
    if (isProcessing) return;

    isProcessing = true;

    try {
        let qrData;

        try {
            qrData = JSON.parse(decodedText);
        } catch {
            showResult("Invalid QR Code!", "error");
            return;
        }

        if (
            qrData.festival !== "SYLF" ||
            !qrData.registration_code
        ) {
            showResult("یہ SYLF کا درست QR Code نہیں ہے۔", "error");
            return;
        }

        const code = qrData.registration_code;

        // Verify registration
        const { data: registration, error: regError } =
            await supabase
                .from("registrations")
                .select("*")
                .eq("registration_code", code)
                .maybeSingle();

        if (regError) throw regError;

        if (!registration) {
            showResult("Registration Not Found!", "error");
            return;
        }

        // Check previous entry
        const { data: previousEntry, error: checkError } =
            await supabase
                .from("gate_checkins")
                .select("id")
                .eq("registration_code", code)
                .maybeSingle();

        if (checkError) throw checkError;

        if (previousEntry) {
            showResult("⚠️ یہ QR Code پہلے ہی استعمال ہو چکا ہے!", "error");
            return;
        }

        // Record entry
        const { error: insertError } = await supabase
            .from("gate_checkins")
            .insert({
                registration_code: code,
                checked_in_at: new Date().toISOString()
            });

        if (insertError) throw insertError;

        showResult(
            "✅ ENTRY SUCCESSFUL\nRegistration: " + code,
            "success"
        );

    } catch (error) {
        console.error(error);
        showResult(
            "System Error: " + error.message,
            "error"
        );
    } finally {
        setTimeout(() => {
            isProcessing = false;
        }, 2500);
    }
}

startButton.addEventListener("click", async () => {
    try {
        if (!scanner) {
            scanner = new Html5Qrcode("reader");
        }

        await scanner.start(
            { facingMode: "environment" },
            { fps: 10, qrbox: 250 },
            verifyQR
        );

        showResult("Scanner Started. QR Code Scan کریں۔", "info");

    } catch (error) {
        showResult("Camera Error: " + error, "error");
    }
});
