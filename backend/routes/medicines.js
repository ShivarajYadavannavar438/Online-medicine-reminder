const express = require('express');
const fs = require('fs');
const path = require('path');
const router = express.Router();

// Sync medicines to JSON file for scheduler
router.post('/sync-medicines', async (req, res) => {
    try {
        const { medicines } = req.body;
        
        // Format medicines for scheduler
        const formattedMedicines = medicines.map(med => ({
            name: med.name,
            dosage: med.dosage,
            times: med.times,
            precaution: med.instructions || '',
            description: med.instructions || '',
            notifications: {
                email: {
                    enabled: true,
                    address: req.user?.email || '02fe23bcs134@kletech.ac.in'
                }
            }
        }));
        
        // Write to medicines.json for scheduler
        const filePath = path.join(__dirname, '..', 'medicines.json');
        fs.writeFileSync(filePath, JSON.stringify(formattedMedicines, null, 2));
        
        res.json({ message: 'Medicines synced successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error syncing medicines', error: error.message });
    }
});

module.exports = router;