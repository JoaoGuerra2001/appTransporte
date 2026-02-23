import express from "express";
import { createServer as createViteServer } from "vite";
import { db, initDb } from "./db.js"; // Note the .js extension for ES modules if needed, but tsx handles .ts
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Database
  initDb();

  // API Routes
  
  // Auth
  app.post("/api/login", (req, res) => {
    const { email, password } = req.body;
    try {
      const user = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
      
      if (user && user.password === password) { // Simple password check for demo
        const { password, ...userWithoutPassword } = user;
        res.json({ user: userWithoutPassword });
      } else {
        res.status(401).json({ error: "Invalid credentials" });
      }
    } catch (e) {
      console.error(e);
      res.status(500).json({ error: "Internal Server Error" });
    }
  });

  app.post("/api/register", (req, res) => {
    const { fullName, email, password, phone, license } = req.body;
    try {
      const stmt = db.prepare("INSERT INTO users (fullName, email, password, phone, license, photoUrl) VALUES (?, ?, ?, ?, ?, ?)");
      const result = stmt.run(fullName, email, password, phone, license, "https://i.pravatar.cc/150?u=" + email);
      res.json({ id: result.lastInsertRowid, fullName, email });
    } catch (error) {
      res.status(400).json({ error: "Email already exists" });
    }
  });

  // Manifests
  app.get("/api/manifests", (req, res) => {
    // In a real app, filter by logged in user. For demo, return all.
    const manifests = db.prepare("SELECT * FROM manifests").all();
    res.json(manifests);
  });

  app.post("/api/manifests", (req, res) => {
    const { containerNumber, containerType, sealNumber, pickupLocation, deliveryLocation, clientName, notes } = req.body;
    
    // Generate a random tracking number
    const trackingNumber = `CONT-${Math.floor(Math.random() * 100000)}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`;
    
    // Set default times for demo purposes (e.g., tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const pickupTimeStart = new Date(tomorrow.setHours(9, 0, 0, 0)).toISOString();
    const pickupTimeEnd = new Date(tomorrow.setHours(10, 30, 0, 0)).toISOString();
    const deliveryTimeStart = new Date(tomorrow.setHours(14, 0, 0, 0)).toISOString();
    const deliveryTimeEnd = new Date(tomorrow.setHours(16, 0, 0, 0)).toISOString();

    try {
      const stmt = db.prepare(`
        INSERT INTO manifests (
          trackingNumber, status, pickupLocation, pickupAddress, deliveryLocation, deliveryAddress,
          pickupTimeStart, pickupTimeEnd, deliveryTimeStart, deliveryTimeEnd,
          containerNumber, containerType, sealNumber, coordinatorName, coordinatorPhone, documents, notes
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
      `);
      
      const result = stmt.run(
        trackingNumber, 'PENDING', pickupLocation, pickupLocation, deliveryLocation, deliveryLocation,
        pickupTimeStart, pickupTimeEnd, deliveryTimeStart, deliveryTimeEnd,
        containerNumber, containerType, sealNumber, clientName, '', '[]', notes
      );
      
      res.json({ id: result.lastInsertRowid, trackingNumber });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create manifest" });
    }
  });

  app.get("/api/manifests/:id", (req, res) => {
    const manifest = db.prepare("SELECT * FROM manifests WHERE trackingNumber = ?").get(req.params.id);
    if (manifest) {
      res.json(manifest);
    } else {
      res.status(404).json({ error: "Manifest not found" });
    }
  });

  // Checklist
  app.get("/api/manifests/:id/checklist", (req, res) => {
    const manifest = db.prepare("SELECT id FROM manifests WHERE trackingNumber = ?").get(req.params.id);
    if (!manifest) return res.status(404).json({error: "Manifest not found"});

    const checklist = db.prepare("SELECT * FROM checklists WHERE manifestId = ?").get(manifest.id);
    res.json(checklist || { items: "[]", photos: "[]" });
  });

  app.post("/api/manifests/:id/checklist", (req, res) => {
    const { items, photos } = req.body;
    const manifest = db.prepare("SELECT id FROM manifests WHERE trackingNumber = ?").get(req.params.id);
    
    if (!manifest) return res.status(404).json({error: "Manifest not found"});

    const existing = db.prepare("SELECT id FROM checklists WHERE manifestId = ?").get(manifest.id);
    
    if (existing) {
      db.prepare("UPDATE checklists SET items = ?, photos = ? WHERE manifestId = ?").run(JSON.stringify(items), JSON.stringify(photos), manifest.id);
    } else {
      db.prepare("INSERT INTO checklists (manifestId, items, photos) VALUES (?, ?, ?)").run(manifest.id, JSON.stringify(items), JSON.stringify(photos));
    }
    res.json({ success: true });
  });

  // Proof of Delivery
  app.post("/api/manifests/:id/delivery", (req, res) => {
    const { recipientName, idNumber, observations, signature } = req.body;
    const manifest = db.prepare("SELECT id FROM manifests WHERE trackingNumber = ?").get(req.params.id);
    
    if (!manifest) return res.status(404).json({error: "Manifest not found"});

    db.prepare(`
      INSERT INTO delivery_proofs (manifestId, recipientName, idNumber, observations, signature, timestamp)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(manifest.id, recipientName, idNumber, observations, signature, new Date().toISOString());
    
    db.prepare("UPDATE manifests SET status = 'COMPLETED' WHERE id = ?").run(manifest.id);
    
    res.json({ success: true });
  });


  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(__dirname, "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
