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
            showResult("Invalid SLYF QR Code!", "error");
            return;
        }

        const code = qrData.registration_code;

        const { data: registration, error } =
            await supabase
                .from("registrations")
                .select("*")
                .eq("registration_code", code)
                .maybeSingle();

        if (error) throw error;

        if (!registration) {
            showResult("Registration Not Found!", "error");
            return;
        }

        const { data: previousEntry, error: checkError } =
            await supabase
                .from("gate_checkins")
                .select("id")
                .eq("registration_code", code)
                .maybeSingle();

        if (checkError) throw checkError;

        if (previousEntry) {
            showResult("ALREADY CHECKED IN!", "error");
            return;
        }

        const { error: insertError } =
            await supabase
                .from("gate_checkins")
                .insert({
                    registration_code: code,
                    registration_id: registration.id,
                    checked_in_at: new Date().toISOString()
                });

        if (insertError) throw insertError;

        showResult(
            "ENTRY SUCCESSFUL!\n" +
            "Name: " + registration.full_name +
            "\nRegistration: " + code,
            "success"
        );

    } catch (error) {
        console.error(error);
        showResult("ERROR: " + error.message, "error");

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

        showResult("SCANNER STARTED. SCAN QR CODE.", "info");

    } catch (error) {
        showResult("CAMERA ERROR: " + error, "error");
    }
});
