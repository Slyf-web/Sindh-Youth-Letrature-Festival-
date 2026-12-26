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

        // Read QR data
        try {
            qrData = JSON.parse(decodedText);
        } catch {
            showResult("Invalid QR Code!", "error");
            return;
        }

        // Verify SYLF QR format
        if (
            qrData.festival !== "SYLF" ||
            !qrData.registration_code
        ) {
            showResult(
                "یہ SYLF کا درست QR Code نہیں ہے۔",
                "error"
            );
            return;
        }

        const code = qrData.registration_code;

        showResult("Verifying Registration...", "info");

        // Verify through secure Supabase Edge Function
        const { data, error } = await supabase.functions.invoke(
            "verify-gate-entry",
            {
                body: {
                    registration_code: code,
                    gate_name: "Main Gate"
                }
            }
        );

        if (error) {
            throw error;
        }

        if (!data || data.success === false || data.error) {
            showResult(
                data?.error || "Entry Verification Failed!",
                "error"
            );
            return;
        }

        // Successful entry
        const visitor = data.visitor || {};

        showResult(
            "✅ ENTRY SUCCESSFUL\n" +
            "Registration: " + code +
            (visitor.full_name
                ? "\nName: " + visitor.full_name
                : ""),
            "success"
        );

    } catch (error) {
        console.error("QR Verification Error:", error);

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

// Start QR Scanner
startButton.addEventListener("click", async () => {
    try {
        if (!scanner) {
            scanner = new Html5Qrcode("reader");
        }

        await scanner.start(
            { facingMode: "environment" },
            {
                fps: 10,
                qrbox: 250
            },
            verifyQR
        );

        showResult(
            "Scanner Started. QR Code Scan کریں۔",
            "info"
        );

    } catch (error) {
        console.error("Camera Error:", error);

        showResult(
            "Camera Error: " + error.message,
            "error"
        );
    }
});
