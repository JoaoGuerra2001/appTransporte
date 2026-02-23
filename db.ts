import Database from 'better-sqlite3';

const db = new Database('fleetmanager.db');

export function initDb() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      fullName TEXT,
      email TEXT UNIQUE,
      password TEXT,
      phone TEXT,
      license TEXT,
      photoUrl TEXT
    );

    CREATE TABLE IF NOT EXISTS manifests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      trackingNumber TEXT,
      status TEXT, -- PENDING, ASSIGNED, IN_PROGRESS, COMPLETED
      pickupLocation TEXT,
      pickupAddress TEXT,
      deliveryLocation TEXT,
      deliveryAddress TEXT,
      pickupTimeStart TEXT,
      pickupTimeEnd TEXT,
      deliveryTimeStart TEXT,
      deliveryTimeEnd TEXT,
      containerNumber TEXT,
      containerType TEXT,
      sealNumber TEXT,
      coordinatorName TEXT,
      coordinatorPhone TEXT,
      documents JSON,
      notes TEXT
    );

    CREATE TABLE IF NOT EXISTS checklists (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      manifestId INTEGER,
      items JSON,
      photos JSON,
      FOREIGN KEY(manifestId) REFERENCES manifests(id)
    );

    CREATE TABLE IF NOT EXISTS delivery_proofs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      manifestId INTEGER,
      recipientName TEXT,
      idNumber TEXT,
      observations TEXT,
      signature TEXT,
      timestamp TEXT,
      FOREIGN KEY(manifestId) REFERENCES manifests(id)
    );
  `);

  // Seed Data if empty
  const userCount = db.prepare('SELECT count(*) as count FROM users').get().count;
  if (userCount === 0) {
    console.log('Seeding database...');
    
    // Users
    db.prepare(`
      INSERT INTO users (fullName, email, password, phone, license, photoUrl)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      'John Doe',
      'john.doe@logistics.com',
      'password123',
      '+1 (555) 000-0000',
      'DL-123456789',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuA8S_HYrR9uzgssnfUT1t1lNZbgg9BC87OdNmhusexHadwRu__FDJWDBxGS7ha7EpU6Pq4U86tEkW_o7Am6iOZ-3WQQcAmU3C3URt4qodMFGe38HxRnMJmn53vU1jnu8Ft92D-VDRTgIdFgYaVbcbuHTQVNzUeWjy-4tRKBNoBmDjdvhKtT0bHyJd0r9ISKlJxRdDKAib8DFWj2HlSQJV3LbARCBv7tZAKlTGxijchX3WwXbxpWIgOqE3-ovkSdJTqMC1o451j8KtZP'
    );

    // Manifests
    const insertManifest = db.prepare(`
      INSERT INTO manifests (
        trackingNumber, status, pickupLocation, pickupAddress, deliveryLocation, deliveryAddress,
        pickupTimeStart, pickupTimeEnd, deliveryTimeStart, deliveryTimeEnd,
        containerNumber, containerType, sealNumber, coordinatorName, coordinatorPhone, documents, notes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // 1. In Progress (Service #TRK-8829 / CONT-98234-X)
    insertManifest.run(
      'CONT-98234-X',
      'IN_PROGRESS',
      'Port of Rotterdam',
      'Havennummer 1234, 3088 GC Rotterdam, Netherlands',
      'Berlin Logistics Hub',
      'Westhafenstraße 1, 13353 Berlin, Germany',
      '2024-10-24 09:00',
      '2024-10-24 10:30',
      '2024-10-25 11:30',
      '2024-10-25 13:00',
      'MSCU1234567',
      '40 pés High Cube',
      'S1928374',
      'Jan van der Berg',
      '+31 6 12345678',
      JSON.stringify([
        { name: 'CMR_Transport_Note.pdf', type: 'Guia de Transporte Internacional' },
        { name: 'Packing_List_V2.pdf', type: 'Detalhes do Inventário' }
      ]),
      'Entrega urgente necessária.'
    );

    // 2. Assigned (CONT-44102-B)
    insertManifest.run(
      'CONT-44102-B',
      'ASSIGNED',
      'Warehouse A - Sector 12',
      '123 Industrial Park, Sector 12',
      'Distribution Hub South',
      '456 Logistics Way, South City',
      '2024-10-26 11:15',
      '2024-10-26 13:00',
      '2024-10-27 09:00',
      '2024-10-27 11:00',
      'MAEU9876543',
      '20 pés Padrão',
      'S9876543',
      'Erik Schmidt',
      '+49 170 9876543',
      JSON.stringify([]),
      null
    );

    // 3. Completed (CONT-11005-A)
    insertManifest.run(
      'CONT-11005-A',
      'COMPLETED',
      'North Port Rail Yard',
      '789 Rail Road, North Port',
      'Port of Long Beach',
      '100 Ocean Blvd, Long Beach',
      '2024-10-23 06:00',
      '2024-10-23 07:00',
      '2024-10-23 07:45',
      '2024-10-23 08:30',
      'CMAU1122334',
      '40 pés Frigorífico',
      'S1122334',
      'Sarah Jones',
      '+1 555 123 4567',
      JSON.stringify([]),
      'Carga com temperatura controlada.'
    );
  }
}

export { db };
