const { createClient } = require('@supabase/supabase-js');
const dotenv = require('dotenv');
dotenv.config();

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

async function checkSchema() {
    console.log("Checking 'reports' table...");
    const { data, error } = await supabase
        .from('reports')
        .select('*')
        .limit(1);

    if (error) {
        console.error("Error fetching reports:", error);
    } else {
        console.log("Sample report structure:", data[0]);
    }

    console.log("\nChecking 'scam_reports' table...");
    const { data: data2, error: error2 } = await supabase
        .from('scam_reports')
        .select('*')
        .limit(1);

    if (error2) {
        console.error("Error fetching scam_reports:", error2);
    } else {
        console.log("Sample scam_report structure:", data2[0]);
    }
}

checkSchema();
