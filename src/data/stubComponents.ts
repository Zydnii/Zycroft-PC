import { PCComponent } from '../types';

export const STUB_COMPONENTS: PCComponent[] = [
  // ==================== CPUs ====================
  // 10 AMD CPUs
  {
    id: 'cpu-amd-7800x3d',
    name: 'AMD Ryzen 7 7800X3D 4.2 GHz 8-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 399.00,
    tdp: 120,
    specs: {
      'Socket': 'AM5',
      'Core Count': '8',
      'Base Clock': '4.2 GHz',
      'Boost Frequency': '5.0 GHz',
      'Cores/Threads': '8 / 16',
      'Base Frequency': '4.2 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-9800x3d',
    name: 'AMD Ryzen 7 9800X3D 4.7 GHz 8-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 479.00,
    tdp: 120,
    specs: {
      'Socket': 'AM5',
      'Core Count': '8',
      'Base Clock': '4.7 GHz',
      'Boost Frequency': '5.2 GHz',
      'Cores/Threads': '8 / 16',
      'Base Frequency': '4.7 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-9950x',
    name: 'AMD Ryzen 9 9950X 4.3 GHz 16-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 649.00,
    tdp: 170,
    specs: {
      'Socket': 'AM5',
      'Core Count': '16',
      'Base Clock': '4.3 GHz',
      'Boost Frequency': '5.7 GHz',
      'Cores/Threads': '16 / 32',
      'Base Frequency': '4.3 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-9900x',
    name: 'AMD Ryzen 9 9900X 4.4 GHz 12-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 499.00,
    tdp: 120,
    specs: {
      'Socket': 'AM5',
      'Core Count': '12',
      'Base Clock': '4.4 GHz',
      'Boost Frequency': '5.6 GHz',
      'Cores/Threads': '12 / 24',
      'Base Frequency': '4.4 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-9700x',
    name: 'AMD Ryzen 7 9700X 3.8 GHz 8-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 359.00,
    tdp: 65,
    specs: {
      'Socket': 'AM5',
      'Core Count': '8',
      'Base Clock': '3.8 GHz',
      'Boost Frequency': '5.5 GHz',
      'Cores/Threads': '8 / 16',
      'Base Frequency': '3.8 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-9600x',
    name: 'AMD Ryzen 5 9600X 3.9 GHz 6-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 279.00,
    tdp: 65,
    specs: {
      'Socket': 'AM5',
      'Core Count': '6',
      'Base Clock': '3.9 GHz',
      'Boost Frequency': '5.4 GHz',
      'Cores/Threads': '6 / 12',
      'Base Frequency': '3.9 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-7950x3d',
    name: 'AMD Ryzen 9 7950X3D 4.2 GHz 16-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 599.00,
    tdp: 120,
    specs: {
      'Socket': 'AM5',
      'Core Count': '16',
      'Base Clock': '4.2 GHz',
      'Boost Frequency': '5.7 GHz',
      'Cores/Threads': '16 / 32',
      'Base Frequency': '4.2 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-7600x',
    name: 'AMD Ryzen 5 7600X 4.7 GHz 6-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 219.00,
    tdp: 105,
    specs: {
      'Socket': 'AM5',
      'Core Count': '6',
      'Base Clock': '4.7 GHz',
      'Boost Frequency': '5.3 GHz',
      'Cores/Threads': '6 / 12',
      'Base Frequency': '4.7 GHz'
    },
    compatibility: {
      socket: 'AM5'
    }
  },
  {
    id: 'cpu-amd-5800x3d',
    name: 'AMD Ryzen 7 5800X3D 3.4 GHz 8-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 329.00,
    tdp: 105,
    specs: {
      'Socket': 'AM4',
      'Core Count': '8',
      'Base Clock': '3.4 GHz',
      'Boost Frequency': '4.5 GHz',
      'Cores/Threads': '8 / 16',
      'Base Frequency': '3.4 GHz'
    },
    compatibility: {
      socket: 'AM4'
    }
  },
  {
    id: 'cpu-amd-5600x',
    name: 'AMD Ryzen 5 5600X 3.7 GHz 6-Core Processor',
    brand: 'AMD',
    category: 'CPU',
    price: 139.00,
    tdp: 65,
    specs: {
      'Socket': 'AM4',
      'Core Count': '6',
      'Base Clock': '3.7 GHz',
      'Boost Frequency': '4.6 GHz',
      'Cores/Threads': '6 / 12',
      'Base Frequency': '3.7 GHz'
    },
    compatibility: {
      socket: 'AM4'
    }
  },

  // 10 Intel CPUs
  {
    id: 'cpu-intel-13700k',
    name: 'Intel Core i7-13700K 3.4 GHz 16-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 349.99,
    tdp: 125,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '16',
      'Base Clock': '3.4 GHz',
      'Boost Frequency': '5.4 GHz',
      'Cores/Threads': '16 / 24',
      'Base Frequency': '3.4 GHz',
      'Integrated Graphics': 'Intel UHD Graphics 770'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-14900k',
    name: 'Intel Core i9-14900K 3.2 GHz 24-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 529.99,
    tdp: 125,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '24',
      'Base Clock': '3.2 GHz',
      'Boost Frequency': '6.0 GHz',
      'Cores/Threads': '24 / 32',
      'Base Frequency': '3.2 GHz',
      'Integrated Graphics': 'Intel UHD Graphics 770'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-14700k',
    name: 'Intel Core i7-14700K 3.4 GHz 20-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 389.99,
    tdp: 125,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '20',
      'Base Clock': '3.4 GHz',
      'Boost Frequency': '5.6 GHz',
      'Cores/Threads': '20 / 28',
      'Base Frequency': '3.4 GHz',
      'Integrated Graphics': 'Intel UHD Graphics 770'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-14600k',
    name: 'Intel Core i5-14600K 3.5 GHz 14-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 299.99,
    tdp: 125,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '14',
      'Base Clock': '3.5 GHz',
      'Boost Frequency': '5.3 GHz',
      'Cores/Threads': '14 / 20',
      'Base Frequency': '3.5 GHz',
      'Integrated Graphics': 'Intel UHD Graphics 770'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-13900k',
    name: 'Intel Core i9-13900K 3.0 GHz 24-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 479.99,
    tdp: 125,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '24',
      'Base Clock': '3.0 GHz',
      'Boost Frequency': '5.8 GHz',
      'Cores/Threads': '24 / 32',
      'Base Frequency': '3.0 GHz',
      'Integrated Graphics': 'Intel UHD Graphics 770'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-13400f',
    name: 'Intel Core i5-13400F 2.5 GHz 10-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 184.99,
    tdp: 65,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '10',
      'Base Clock': '2.5 GHz',
      'Boost Frequency': '4.6 GHz',
      'Cores/Threads': '10 / 16',
      'Base Frequency': '2.5 GHz',
      'Integrated Graphics': 'No'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-12400f',
    name: 'Intel Core i5-12400F 2.5 GHz 6-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 109.99,
    tdp: 65,
    specs: {
      'Socket': 'LGA1700',
      'Core Count': '6',
      'Base Clock': '2.5 GHz',
      'Boost Frequency': '4.4 GHz',
      'Cores/Threads': '6 / 12',
      'Base Frequency': '2.5 GHz',
      'Integrated Graphics': 'No'
    },
    compatibility: {
      socket: 'LGA1700'
    }
  },
  {
    id: 'cpu-intel-285k',
    name: 'Intel Core Ultra 9 285K 3.7 GHz 24-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 589.00,
    tdp: 125,
    specs: {
      'Socket': 'LGA1851',
      'Core Count': '24',
      'Base Clock': '3.7 GHz',
      'Boost Frequency': '5.7 GHz',
      'Cores/Threads': '24 / 24',
      'Base Frequency': '3.7 GHz',
      'Integrated Graphics': 'Intel Graphics'
    },
    compatibility: {
      socket: 'LGA1851'
    }
  },
  {
    id: 'cpu-intel-265k',
    name: 'Intel Core Ultra 7 265K 3.3 GHz 20-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 394.00,
    tdp: 125,
    specs: {
      'Socket': 'LGA1851',
      'Core Count': '20',
      'Base Clock': '3.3 GHz',
      'Boost Frequency': '5.5 GHz',
      'Cores/Threads': '20 / 20',
      'Base Frequency': '3.3 GHz',
      'Integrated Graphics': 'Intel Graphics'
    },
    compatibility: {
      socket: 'LGA1851'
    }
  },
  {
    id: 'cpu-intel-245k',
    name: 'Intel Core Ultra 5 245K 4.2 GHz 14-Core Processor',
    brand: 'Intel',
    category: 'CPU',
    price: 309.00,
    tdp: 125,
    specs: {
      'Socket': 'LGA1851',
      'Core Count': '14',
      'Base Clock': '4.2 GHz',
      'Boost Frequency': '5.2 GHz',
      'Cores/Threads': '14 / 14',
      'Base Frequency': '4.2 GHz',
      'Integrated Graphics': 'Intel Graphics'
    },
    compatibility: {
      socket: 'LGA1851'
    }
  },

  // ==================== MOTHERBOARDS ====================
  {
    id: 'mobo-asus-maximus-z890',
    name: 'ASUS ROG Maximus Z890 Hero',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 699.00,
    tdp: 60,
    specs: {
      'Socket': 'LGA1851',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1851',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-asus-z790-e',
    name: 'ASUS ROG Strix Z790-E Gaming WiFi II',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 399.99,
    tdp: 55,
    specs: {
      'Socket': 'LGA1700',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1700',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-msi-x870e-tomahawk',
    name: 'MSI MAG X870E Tomahawk WiFi',
    brand: 'MSI',
    category: 'Motherboard',
    price: 299.99,
    tdp: 50,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '256 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-gigabyte-x870-aorus-elite',
    name: 'Gigabyte X870 AORUS ELITE AX',
    brand: 'Gigabyte',
    category: 'Motherboard',
    price: 249.00,
    tdp: 45,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-msi-b650-itx',
    name: 'MSI MPG B650I EDGE WIFI Mini-ITX',
    brand: 'MSI',
    category: 'Motherboard',
    price: 249.99,
    tdp: 40,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'Mini-ITX',
      'RAM Type': 'DDR5',
      'Max Memory': '96 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'Mini-ITX'
    }
  },
  {
    id: 'mobo-gigabyte-h610m-d4',
    name: 'Gigabyte H610M S2H DDR4 Micro-ATX',
    brand: 'Gigabyte',
    category: 'Motherboard',
    price: 79.99,
    tdp: 30,
    specs: {
      'Socket': 'LGA1700',
      'Form Factor': 'Micro-ATX',
      'RAM Type': 'DDR4',
      'Max Memory': '64 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'LGA1700',
      ramType: 'DDR4',
      formFactor: 'Micro-ATX'
    }
  },
  {
    id: 'mobo-asrock-b760m-steel-legend',
    name: 'ASRock B760M Steel Legend WiFi Micro-ATX',
    brand: 'ASRock',
    category: 'Motherboard',
    price: 159.99,
    tdp: 35,
    specs: {
      'Socket': 'LGA1700',
      'Form Factor': 'Micro-ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1700',
      ramType: 'DDR5',
      formFactor: 'Micro-ATX'
    }
  },
  {
    id: 'mobo-asus-tuf-x670e',
    name: 'ASUS TUF Gaming X670E-Plus WiFi',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 289.99,
    tdp: 50,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-msi-b650-gaming-plus',
    name: 'MSI B650 Gaming Plus WiFi',
    brand: 'MSI',
    category: 'Motherboard',
    price: 169.99,
    tdp: 45,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-asrock-b650i-lightning',
    name: 'ASRock PG B650I Lightning WiFi Mini-ITX',
    brand: 'ASRock',
    category: 'Motherboard',
    price: 199.99,
    tdp: 35,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'Mini-ITX',
      'RAM Type': 'DDR5',
      'Max Memory': '96 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'Mini-ITX'
    }
  },
  {
    id: 'mobo-asus-strix-b550',
    name: 'ASUS ROG Strix B550-F Gaming WiFi II',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 169.99,
    tdp: 40,
    specs: {
      'Socket': 'AM4',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR4',
      'Max Memory': '128 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM4',
      ramType: 'DDR4',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-msi-b550m-pro',
    name: 'MSI B550M PRO-VDH WiFi Micro-ATX',
    brand: 'MSI',
    category: 'Motherboard',
    price: 109.99,
    tdp: 30,
    specs: {
      'Socket': 'AM4',
      'Form Factor': 'Micro-ATX',
      'RAM Type': 'DDR4',
      'Max Memory': '128 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM4',
      ramType: 'DDR4',
      formFactor: 'Micro-ATX'
    }
  },
  {
    id: 'mobo-asrock-b550m-itx',
    name: 'ASRock B550M-ITX/ac Mini-ITX',
    brand: 'ASRock',
    category: 'Motherboard',
    price: 119.99,
    tdp: 30,
    specs: {
      'Socket': 'AM4',
      'Form Factor': 'Mini-ITX',
      'RAM Type': 'DDR4',
      'Max Memory': '64 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM4',
      ramType: 'DDR4',
      formFactor: 'Mini-ITX'
    }
  },
  {
    id: 'mobo-msi-b760-tomahawk',
    name: 'MSI MAG B760 Tomahawk WiFi DDR4',
    brand: 'MSI',
    category: 'Motherboard',
    price: 169.99,
    tdp: 45,
    specs: {
      'Socket': 'LGA1700',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR4',
      'Max Memory': '128 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1700',
      ramType: 'DDR4',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-gigabyte-z790-ice',
    name: 'Gigabyte Z790 AORUS ELITE AX ICE',
    brand: 'Gigabyte',
    category: 'Motherboard',
    price: 259.99,
    tdp: 55,
    specs: {
      'Socket': 'LGA1700',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1700',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-asus-prime-z890',
    name: 'ASUS PRIME Z890-P WIFI',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 269.99,
    tdp: 50,
    specs: {
      'Socket': 'LGA1851',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1851',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-msi-pro-z890',
    name: 'MSI PRO Z890-A WIFI',
    brand: 'MSI',
    category: 'Motherboard',
    price: 289.00,
    tdp: 50,
    specs: {
      'Socket': 'LGA1851',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1851',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-asrock-z890-taichi',
    name: 'ASRock Z890 Taichi WiFi ATX',
    brand: 'ASRock',
    category: 'Motherboard',
    price: 499.00,
    tdp: 60,
    specs: {
      'Socket': 'LGA1851',
      'Form Factor': 'ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1851',
      ramType: 'DDR5',
      formFactor: 'ATX'
    }
  },
  {
    id: 'mobo-gigabyte-b650m-ice',
    name: 'Gigabyte B650M AORUS ELITE AX ICE Micro-ATX',
    brand: 'Gigabyte',
    category: 'Motherboard',
    price: 189.99,
    tdp: 35,
    specs: {
      'Socket': 'AM5',
      'Form Factor': 'Micro-ATX',
      'RAM Type': 'DDR5',
      'Max Memory': '192 GB',
      'PCIe Version': 'PCIe 4.0 x16'
    },
    compatibility: {
      socket: 'AM5',
      ramType: 'DDR5',
      formFactor: 'Micro-ATX'
    }
  },
  {
    id: 'mobo-asus-strix-z890-i',
    name: 'ASUS ROG Strix Z890-I Gaming WiFi Mini-ITX',
    brand: 'ASUS',
    category: 'Motherboard',
    price: 419.99,
    tdp: 40,
    specs: {
      'Socket': 'LGA1851',
      'Form Factor': 'Mini-ITX',
      'RAM Type': 'DDR5',
      'Max Memory': '96 GB',
      'PCIe Version': 'PCIe 5.0 x16'
    },
    compatibility: {
      socket: 'LGA1851',
      ramType: 'DDR5',
      formFactor: 'Mini-ITX'
    }
  },

  // ==================== MEMORY ====================
  {
    id: 'ram-corsair-ddr5-32gb',
    name: 'Corsair Vengeance 32 GB (2 x 16 GB) DDR5-6000 CL30',
    brand: 'Corsair',
    category: 'Memory',
    price: 114.99,
    tdp: 8,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL30', 'Voltage': '1.40 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '6000MHz' }
  },
  {
    id: 'ram-gskill-ddr4-16gb',
    name: 'G.Skill Ripjaws V 16 GB (2 x 8 GB) DDR4-3200 CL16',
    brand: 'G.Skill',
    category: 'Memory',
    price: 36.99,
    tdp: 5,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR4-3200', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 16, memorySpeed: '3200MHz' }
  },
  {
    id: 'ram-crucial-ddr5-16gb',
    name: 'Crucial Pro 16 GB (2 x 8 GB) DDR5-5600 CL46',
    brand: 'Crucial',
    category: 'Memory',
    price: 54.99,
    tdp: 6,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR5-5600', 'CAS Latency': 'CL46', 'Voltage': '1.10 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 16, memorySpeed: '5600MHz' }
  },
  {
    id: 'ram-teamgroup-ddr4-32gb',
    name: 'TeamGroup T-Force Vulcan Z 32 GB (2 x 16 GB) DDR4-3600 CL18',
    brand: 'TeamGroup',
    category: 'Memory',
    price: 61.99,
    tdp: 6,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR4-3600', 'CAS Latency': 'CL18', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 32, memorySpeed: '3600MHz' }
  },
  {
    id: 'ram-gskill-ddr5-64gb',
    name: 'G.Skill Trident Z5 RGB 64 GB (2 x 32 GB) DDR5-6400 CL32',
    brand: 'G.Skill',
    category: 'Memory',
    price: 219.99,
    tdp: 10,
    specs: { 'Capacity': '64 GB (2 x 32 GB)', 'Speed': 'DDR5-6400', 'CAS Latency': 'CL32', 'Voltage': '1.40 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 64, memorySpeed: '6400MHz' }
  },
  {
    id: 'ram-corsair-ddr4-16gb',
    name: 'Corsair Vengeance LPX 16 GB (2 x 8 GB) DDR4-3200 CL16',
    brand: 'Corsair',
    category: 'Memory',
    price: 44.99,
    tdp: 5,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR4-3200', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 16, memorySpeed: '3200MHz' }
  },
  {
    id: 'ram-kingston-ddr5-32gb',
    name: 'Kingston FURY Beast 32 GB (2 x 16 GB) DDR5-6000 CL36',
    brand: 'Kingston',
    category: 'Memory',
    price: 129.99,
    tdp: 8,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL36', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '6000MHz' }
  },
  {
    id: 'ram-xpg-ddr4-16gb',
    name: 'XPG GAMMIX D10 16 GB (2 x 8 GB) DDR4-3200 CL16',
    brand: 'XPG',
    category: 'Memory',
    price: 39.99,
    tdp: 5,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR4-3200', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 16, memorySpeed: '3200MHz' }
  },
  {
    id: 'ram-patriot-ddr5-32gb',
    name: 'Patriot Viper Venom 32 GB (2 x 16 GB) DDR5-5600 CL36',
    brand: 'Patriot',
    category: 'Memory',
    price: 99.99,
    tdp: 7,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-5600', 'CAS Latency': 'CL36', 'Voltage': '1.25 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '5600MHz' }
  },
  {
    id: 'ram-corsair-ddr5-64gb',
    name: 'Corsair Dominator Platinum RGB 64 GB (2 x 32 GB) DDR5-6600 CL32',
    brand: 'Corsair',
    category: 'Memory',
    price: 299.99,
    tdp: 11,
    specs: { 'Capacity': '64 GB (2 x 32 GB)', 'Speed': 'DDR5-6600', 'CAS Latency': 'CL32', 'Voltage': '1.40 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 64, memorySpeed: '6600MHz' }
  },
  {
    id: 'ram-teamgroup-ddr5-32gb',
    name: 'TeamGroup T-Create Expert 32 GB (2 x 16 GB) DDR5-6000 CL30',
    brand: 'TeamGroup',
    category: 'Memory',
    price: 104.99,
    tdp: 8,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL30', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '6000MHz' }
  },
  {
    id: 'ram-crucial-ddr4-64gb',
    name: 'Crucial Ballistix 64 GB (2 x 32 GB) DDR4-3200 CL16',
    brand: 'Crucial',
    category: 'Memory',
    price: 139.99,
    tdp: 10,
    specs: { 'Capacity': '64 GB (2 x 32 GB)', 'Speed': 'DDR4-3200', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 64, memorySpeed: '3200MHz' }
  },
  {
    id: 'ram-kingston-ddr4-32gb',
    name: 'Kingston FURY Renegade 32 GB (2 x 16 GB) DDR4-3600 CL16',
    brand: 'Kingston',
    category: 'Memory',
    price: 89.99,
    tdp: 7,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR4-3600', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 32, memorySpeed: '3600MHz' }
  },
  {
    id: 'ram-gskill-ddr5-32gb',
    name: 'G.Skill Flare X5 Series 32 GB (2 x 16 GB) DDR5-6000 CL30',
    brand: 'G.Skill',
    category: 'Memory',
    price: 108.99,
    tdp: 8,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL30', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '6000MHz' }
  },
  {
    id: 'ram-xpg-ddr5-32gb',
    name: 'XPG Lancer RGB 32 GB (2 x 16 GB) DDR5-6000 CL40',
    brand: 'XPG',
    category: 'Memory',
    price: 119.99,
    tdp: 8,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL40', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 32, memorySpeed: '6000MHz' }
  },
  {
    id: 'ram-corsair-ddr4-32gb',
    name: 'Corsair Vengeance RGB Pro 32 GB (2 x 16 GB) DDR4-3600 CL18',
    brand: 'Corsair',
    category: 'Memory',
    price: 94.99,
    tdp: 7,
    specs: { 'Capacity': '32 GB (2 x 16 GB)', 'Speed': 'DDR4-3600', 'CAS Latency': 'CL18', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 32, memorySpeed: '3600MHz' }
  },
  {
    id: 'ram-siliconpower-ddr4-16gb',
    name: 'Silicon Power Value Gaming 16 GB (2 x 8 GB) DDR4-3200 CL16',
    brand: 'Silicon Power',
    category: 'Memory',
    price: 29.99,
    tdp: 5,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR4-3200', 'CAS Latency': 'CL16', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 16, memorySpeed: '3200MHz' }
  },
  {
    id: 'ram-gskill-ddr4-64gb',
    name: 'G.Skill Ripjaws V 64 GB (2 x 32 GB) DDR4-3600 CL18',
    brand: 'G.Skill',
    category: 'Memory',
    price: 129.99,
    tdp: 9,
    specs: { 'Capacity': '64 GB (2 x 32 GB)', 'Speed': 'DDR4-3600', 'CAS Latency': 'CL18', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 64, memorySpeed: '3600MHz' }
  },
  {
    id: 'ram-patriot-ddr4-16gb',
    name: 'Patriot Viper Steel 16 GB (2 x 8 GB) DDR4-3600 CL17',
    brand: 'Patriot',
    category: 'Memory',
    price: 38.99,
    tdp: 5,
    specs: { 'Capacity': '16 GB (2 x 8 GB)', 'Speed': 'DDR4-3600', 'CAS Latency': 'CL17', 'Voltage': '1.35 V' },
    compatibility: { ramType: 'DDR4', memoryCapacity: 16, memorySpeed: '3600MHz' }
  },
  {
    id: 'ram-teamgroup-ddr5-64gb',
    name: 'TeamGroup T-Force Delta RGB 64 GB (2 x 32 GB) DDR5-6000 CL38',
    brand: 'TeamGroup',
    category: 'Memory',
    price: 189.99,
    tdp: 10,
    specs: { 'Capacity': '64 GB (2 x 32 GB)', 'Speed': 'DDR5-6000', 'CAS Latency': 'CL38', 'Voltage': '1.30 V' },
    compatibility: { ramType: 'DDR5', memoryCapacity: 64, memorySpeed: '6000MHz' }
  },

  // ==================== VIDEO CARDS ====================
  {
    id: 'gpu-nvidia-4080super',
    name: 'NVIDIA Founders Edition GeForce RTX 4080 SUPER 16 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 999.99,
    tdp: 320,
    specs: { 'Memory': '16 GB GDDR6X', 'Core Clock': '2.21 GHz', 'Length': '310 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 310 }
  },
  {
    id: 'gpu-asus-4060ti-rog',
    name: 'ASUS ROG Strix GeForce RTX 4060 Ti 8 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 449.99,
    tdp: 160,
    specs: { 'Memory': '8 GB GDDR6', 'Core Clock': '2.31 GHz', 'Length': '311 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 311 }
  },
  {
    id: 'gpu-msi-4060-itx',
    name: 'MSI GeForce RTX 4060 AERO ITX OC 8 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 299.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '167 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 167 }
  },
  {
    id: 'gpu-amd-7900xtx',
    name: 'AMD Radeon RX 7900 XTX 24 GB',
    brand: 'AMD',
    category: 'Video Card',
    price: 999.99,
    tdp: 355,
    specs: { 'Memory': '24 GB GDDR6', 'Length': '287 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 287 }
  },
  {
    id: 'gpu-gigabyte-4090',
    name: 'Gigabyte GAMING OC GeForce RTX 4090 24 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 1699.99,
    tdp: 450,
    specs: { 'Memory': '24 GB GDDR6X', 'Length': '340 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 340 }
  },
  {
    id: 'gpu-asus-4070super',
    name: 'ASUS DUAL GeForce RTX 4070 SUPER 12 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 599.99,
    tdp: 220,
    specs: { 'Memory': '12 GB GDDR6X', 'Length': '267 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 267 }
  },
  {
    id: 'gpu-xfx-7800xt',
    name: 'XFX Speedster MERC 319 Radeon RX 7800 XT 16 GB',
    brand: 'XFX',
    category: 'Video Card',
    price: 499.99,
    tdp: 263,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '326 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 326 }
  },
  {
    id: 'gpu-sapphire-7900gre',
    name: 'Sapphire PULSE Radeon RX 7900 GRE 16 GB',
    brand: 'Sapphire',
    category: 'Video Card',
    price: 549.99,
    tdp: 260,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '320 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 320 }
  },
  {
    id: 'gpu-zotac-4070tis',
    name: 'Zotac GAMING Trinity GeForce RTX 4070 Ti SUPER 16 GB',
    brand: 'Zotac',
    category: 'Video Card',
    price: 799.99,
    tdp: 285,
    specs: { 'Memory': '16 GB GDDR6X', 'Length': '306 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 306 }
  },
  {
    id: 'gpu-msi-4080super-suprim',
    name: 'MSI SUPRIM X GeForce RTX 4080 SUPER 16 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 1199.99,
    tdp: 320,
    specs: { 'Memory': '16 GB GDDR6X', 'Length': '336 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 336 }
  },
  {
    id: 'gpu-asrock-7600',
    name: 'ASRock Challenger OC Radeon RX 7600 8 GB',
    brand: 'ASRock',
    category: 'Video Card',
    price: 259.99,
    tdp: 165,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '269 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 269 }
  },
  {
    id: 'gpu-gigabyte-4060',
    name: 'Gigabyte WINDFORCE OC GeForce RTX 4060 8 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 299.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '192 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 192 }
  },
  {
    id: 'gpu-msi-7700xt',
    name: 'MSI GAMING X SLIM Radeon RX 7700 XT 12 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 419.99,
    tdp: 245,
    specs: { 'Memory': '12 GB GDDR6', 'Length': '307 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 307 }
  },
  {
    id: 'gpu-powercolor-7900xt',
    name: 'PowerColor Hellhound Radeon RX 7900 XT 20 GB',
    brand: 'PowerColor',
    category: 'Video Card',
    price: 749.99,
    tdp: 300,
    specs: { 'Memory': '20 GB GDDR6', 'Length': '320 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 320 }
  },
  {
    id: 'gpu-pny-4080super',
    name: 'PNY VERTO OC GeForce RTX 4080 SUPER 16 GB',
    brand: 'PNY',
    category: 'Video Card',
    price: 999.99,
    tdp: 320,
    specs: { 'Memory': '16 GB GDDR6X', 'Length': '331 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 331 }
  },
  {
    id: 'gpu-asus-7800xt-tuf',
    name: 'ASUS TUF GAMING OC Radeon RX 7800 XT 16 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 519.99,
    tdp: 263,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '319 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 319 }
  },
  {
    id: 'gpu-gigabyte-4070',
    name: 'Gigabyte WINDFORCE OC GeForce RTX 4070 12 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 549.99,
    tdp: 200,
    specs: { 'Memory': '12 GB GDDR6X', 'Length': '261 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 261 }
  },
  {
    id: 'gpu-intel-arc-a770',
    name: 'Intel Limited Edition Arc A770 16 GB',
    brand: 'Intel',
    category: 'Video Card',
    price: 289.99,
    tdp: 225,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '280 mm', 'Power Connectors': '1x 8-Pin, 1x 6-Pin' },
    compatibility: { gpuLength: 280 }
  },
  {
    id: 'gpu-sapphire-7600xt',
    name: 'Sapphire PULSE Radeon RX 7600 XT 16 GB',
    brand: 'Sapphire',
    category: 'Video Card',
    price: 329.99,
    tdp: 190,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '250 mm', 'Power Connectors': '2x 8-Pin' },
    compatibility: { gpuLength: 250 }
  },
  {
    id: 'gpu-zotac-4060',
    name: 'Zotac GAMING Twin Edge OC White Edition GeForce RTX 4060 8 GB',
    brand: 'Zotac',
    category: 'Video Card',
    price: 309.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '221 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 221 }
  },
  {
    id: 'gpu-asus-4050',
    name: 'ASUS DUAL GeForce RTX 4050 6 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 199.99,
    tdp: 100,
    specs: { 'Memory': '6 GB GDDR6', 'Length': '227 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 227 }
  },
  {
    id: 'gpu-msi-4050ti',
    name: 'MSI VENTUS 2X GeForce RTX 4050 Ti 8 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 249.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '235 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 235 }
  },
  {
    id: 'gpu-gigabyte-4060ti-16gb',
    name: 'Gigabyte GAMING OC GeForce RTX 4060 Ti 16 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 499.99,
    tdp: 165,
    specs: { 'Memory': '16 GB GDDR6', 'Length': '281 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 281 }
  },
  {
    id: 'gpu-founders-4070ti',
    name: 'NVIDIA Founders Edition GeForce RTX 4070 Ti 12 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 799.99,
    tdp: 285,
    specs: { 'Memory': '12 GB GDDR6X', 'Length': '285 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 285 }
  },
  {
    id: 'gpu-founders-4080',
    name: 'NVIDIA Founders Edition GeForce RTX 4080 16 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 1199.99,
    tdp: 320,
    specs: { 'Memory': '16 GB GDDR6X', 'Length': '304 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 304 }
  },
  {
    id: 'gpu-msi-4090d',
    name: 'MSI SUPRIM X GeForce RTX 4090 D 24 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 1599.99,
    tdp: 425,
    specs: { 'Memory': '24 GB GDDR6X', 'Length': '336 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 336 }
  },
  {
    id: 'gpu-gigabyte-4060-lp',
    name: 'Gigabyte Low Profile GeForce RTX 4060 8 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 319.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR6', 'Length': '182 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 182 }
  },
  {
    id: 'gpu-founders-4070s',
    name: 'NVIDIA Founders Edition GeForce RTX 4070 SUPER 12 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 599.99,
    tdp: 220,
    specs: { 'Memory': '12 GB GDDR6X', 'Length': '244 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 244 }
  },
  {
    id: 'gpu-asus-5050',
    name: 'ASUS DUAL GeForce RTX 5050 8 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 249.99,
    tdp: 115,
    specs: { 'Memory': '8 GB GDDR7', 'Length': '220 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 220 }
  },
  {
    id: 'gpu-msi-5060',
    name: 'MSI VENTUS 3X GeForce RTX 5060 8 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 329.99,
    tdp: 130,
    specs: { 'Memory': '8 GB GDDR7', 'Length': '255 mm', 'Power Connectors': '1x 8-Pin' },
    compatibility: { gpuLength: 255 }
  },
  {
    id: 'gpu-gigabyte-5060ti',
    name: 'Gigabyte AERO OC GeForce RTX 5060 Ti 12 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 429.99,
    tdp: 160,
    specs: { 'Memory': '12 GB GDDR7', 'Length': '280 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 280 }
  },
  {
    id: 'gpu-founders-5070',
    name: 'NVIDIA Founders Edition GeForce RTX 5070 12 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 599.99,
    tdp: 220,
    specs: { 'Memory': '12 GB GDDR7', 'Length': '266 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 266 }
  },
  {
    id: 'gpu-asus-5070ti',
    name: 'ASUS TUF GAMING OC GeForce RTX 5070 Ti 16 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 799.99,
    tdp: 275,
    specs: { 'Memory': '16 GB GDDR7', 'Length': '300 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 300 }
  },
  {
    id: 'gpu-zotac-5070s',
    name: 'Zotac GAMING Trinity GeForce RTX 5070 SUPER 16 GB',
    brand: 'Zotac',
    category: 'Video Card',
    price: 849.99,
    tdp: 285,
    specs: { 'Memory': '16 GB GDDR7', 'Length': '306 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 306 }
  },
  {
    id: 'gpu-founders-5080',
    name: 'NVIDIA Founders Edition GeForce RTX 5080 16 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 1199.99,
    tdp: 350,
    specs: { 'Memory': '16 GB GDDR7', 'Length': '310 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 310 }
  },
  {
    id: 'gpu-msi-5080ti',
    name: 'MSI SUPRIM X GeForce RTX 5080 Ti 20 GB',
    brand: 'MSI',
    category: 'Video Card',
    price: 1399.99,
    tdp: 380,
    specs: { 'Memory': '20 GB GDDR7', 'Length': '336 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 336 }
  },
  {
    id: 'gpu-gigabyte-5080s',
    name: 'Gigabyte AORUS MASTER GeForce RTX 5080 SUPER 20 GB',
    brand: 'Gigabyte',
    category: 'Video Card',
    price: 1499.99,
    tdp: 400,
    specs: { 'Memory': '20 GB GDDR7', 'Length': '345 mm', 'Power Connectors': '1x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 345 }
  },
  {
    id: 'gpu-founders-5090',
    name: 'NVIDIA Founders Edition GeForce RTX 5090 32 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 1999.99,
    tdp: 550,
    specs: { 'Memory': '32 GB GDDR7', 'Length': '340 mm', 'Power Connectors': '2x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 340 }
  },
  {
    id: 'gpu-asus-5090ti',
    name: 'ASUS ROG STRIX GeForce RTX 5090 Ti 32 GB',
    brand: 'ASUS',
    category: 'Video Card',
    price: 2399.99,
    tdp: 600,
    specs: { 'Memory': '32 GB GDDR7', 'Length': '360 mm', 'Power Connectors': '2x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 360 }
  },
  {
    id: 'gpu-nvidia-titan-ada',
    name: 'NVIDIA TITAN Ada Generation 48 GB',
    brand: 'NVIDIA',
    category: 'Video Card',
    price: 2999.99,
    tdp: 800,
    specs: { 'Memory': '48 GB GDDR6X', 'Length': '350 mm', 'Power Connectors': '2x 16-Pin (12VHPWR)' },
    compatibility: { gpuLength: 350 }
  },


  // ==================== STORAGE ====================
  {
    id: 'storage-samsung-990pro-2tb',
    name: 'Samsung 990 Pro 2 TB M.2-2280 PCIe 4.0 x4 NVMe SSD',
    brand: 'Samsung',
    category: 'Storage',
    price: 169.99,
    tdp: 6,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7450 MB/s', 'Write Speed': '6900 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-crucial-mx500-1tb',
    name: 'Crucial MX500 1 TB 2.5" SATA SSD',
    brand: 'Crucial',
    category: 'Storage',
    price: 79.99,
    tdp: 4,
    specs: { 'Capacity': '1 TB', 'Form Factor': '2.5"', 'Interface': 'SATA 6 Gb/s', 'Read Speed': '560 MB/s', 'Write Speed': '510 MB/s' },
    compatibility: { storageType: 'SATA SSD' }
  },
  {
    id: 'storage-wd-black-sn850x-2tb',
    name: 'Western Digital Black SN850X 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Western Digital',
    category: 'Storage',
    price: 154.99,
    tdp: 6,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7300 MB/s', 'Write Speed': '6600 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-samsung-970-evo-plus-1tb',
    name: 'Samsung 970 Evo Plus 1 TB M.2-2280 PCIe 3.0 X4 NVMe Solid State Drive',
    brand: 'Samsung',
    category: 'Storage',
    price: 89.99,
    tdp: 5,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 3.0 x4 NVMe', 'Read Speed': '3500 MB/s', 'Write Speed': '3300 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-seagate-barracuda-2tb',
    name: 'Seagate Barracuda Compute 2 TB 3.5" 7200 RPM Internal Hard Drive',
    brand: 'Seagate',
    category: 'Storage',
    price: 64.99,
    tdp: 8,
    specs: { 'Capacity': '2 TB', 'Form Factor': '3.5"', 'Interface': 'SATA 6 Gb/s', 'Cache': '256 MB', 'RPM': '7200' },
    compatibility: { storageType: 'SATA HDD' }
  },
  {
    id: 'storage-kingston-nv2-1tb',
    name: 'Kingston NV2 1 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Kingston',
    category: 'Storage',
    price: 60.99,
    tdp: 5,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '3500 MB/s', 'Write Speed': '2100 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-crucial-p3-plus-2tb',
    name: 'Crucial P3 Plus 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Crucial',
    category: 'Storage',
    price: 119.99,
    tdp: 5,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '5000 MB/s', 'Write Speed': '4200 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-corsair-mp600-pro-xt-2tb',
    name: 'Corsair MP600 PRO XT 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Corsair',
    category: 'Storage',
    price: 159.99,
    tdp: 7,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7100 MB/s', 'Write Speed': '6800 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-solidigm-p44-pro-1tb',
    name: 'Solidigm P44 Pro 1 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Solidigm',
    category: 'Storage',
    price: 84.99,
    tdp: 6,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7000 MB/s', 'Write Speed': '6500 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-wd-blue-sn580-1tb',
    name: 'Western Digital Blue SN580 1 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Western Digital',
    category: 'Storage',
    price: 74.99,
    tdp: 5,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '4150 MB/s', 'Write Speed': '4150 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-samsung-870-evo-2tb',
    name: 'Samsung 870 Evo 2 TB 2.5" Solid State Drive',
    brand: 'Samsung',
    category: 'Storage',
    price: 149.99,
    tdp: 3,
    specs: { 'Capacity': '2 TB', 'Form Factor': '2.5"', 'Interface': 'SATA 6 Gb/s', 'Read Speed': '560 MB/s', 'Write Speed': '530 MB/s' },
    compatibility: { storageType: 'SATA SSD' }
  },
  {
    id: 'storage-crucial-t700-2tb',
    name: 'Crucial T700 2 TB M.2-2280 PCIe 5.0 X4 NVMe Solid State Drive',
    brand: 'Crucial',
    category: 'Storage',
    price: 269.99,
    tdp: 10,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 5.0 x4 NVMe', 'Read Speed': '12400 MB/s', 'Write Speed': '11800 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-teamgroup-mp33-1tb',
    name: 'TEAMGROUP MP33 1 TB M.2-2280 PCIe 3.0 X4 NVMe Solid State Drive',
    brand: 'TEAMGROUP',
    category: 'Storage',
    price: 54.99,
    tdp: 5,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 3.0 x4 NVMe', 'Read Speed': '1800 MB/s', 'Write Speed': '1500 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-wd-red-plus-4tb',
    name: 'Western Digital Red Plus 4 TB 3.5" 5400 RPM Internal Hard Drive',
    brand: 'Western Digital',
    category: 'Storage',
    price: 89.99,
    tdp: 5,
    specs: { 'Capacity': '4 TB', 'Form Factor': '3.5"', 'Interface': 'SATA 6 Gb/s', 'Cache': '256 MB', 'RPM': '5400' },
    compatibility: { storageType: 'SATA HDD' }
  },
  {
    id: 'storage-seagate-firecuda-530-2tb',
    name: 'Seagate FireCuda 530 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Seagate',
    category: 'Storage',
    price: 179.99,
    tdp: 7,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7300 MB/s', 'Write Speed': '6900 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-sabrent-rocket-4-1tb',
    name: 'Sabrent Rocket 4.0 1 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Sabrent',
    category: 'Storage',
    price: 89.99,
    tdp: 6,
    specs: { 'Capacity': '1 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '5000 MB/s', 'Write Speed': '4400 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-lexar-nm790-2tb',
    name: 'Lexar NM790 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Lexar',
    category: 'Storage',
    price: 124.99,
    tdp: 6,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '7400 MB/s', 'Write Speed': '6500 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-siliconpower-ud90-2tb',
    name: 'Silicon Power UD90 2 TB M.2-2280 PCIe 4.0 X4 NVMe Solid State Drive',
    brand: 'Silicon Power',
    category: 'Storage',
    price: 104.99,
    tdp: 5,
    specs: { 'Capacity': '2 TB', 'Form Factor': 'M.2 2280', 'Interface': 'PCIe 4.0 x4 NVMe', 'Read Speed': '5000 MB/s', 'Write Speed': '4800 MB/s' },
    compatibility: { storageType: 'M.2 NVMe' }
  },
  {
    id: 'storage-pny-cs900-500gb',
    name: 'PNY CS900 500 GB 2.5" Solid State Drive',
    brand: 'PNY',
    category: 'Storage',
    price: 34.99,
    tdp: 2,
    specs: { 'Capacity': '500 GB', 'Form Factor': '2.5"', 'Interface': 'SATA 6 Gb/s', 'Read Speed': '550 MB/s', 'Write Speed': '500 MB/s' },
    compatibility: { storageType: 'SATA SSD' }
  },
  {
    id: 'storage-seagate-ironwolf-8tb',
    name: 'Seagate IronWolf NAS 8 TB 3.5" 7200 RPM Internal Hard Drive',
    brand: 'Seagate',
    category: 'Storage',
    price: 189.99,
    tdp: 9,
    specs: { 'Capacity': '8 TB', 'Form Factor': '3.5"', 'Interface': 'SATA 6 Gb/s', 'Cache': '256 MB', 'RPM': '7200' },
    compatibility: { storageType: 'SATA HDD' }
  },

  // ==================== CASES ====================
  {
    id: 'case-lianli-o11d',
    name: 'Lian Li O11 Dynamic EVO ATX Mid Tower Case',
    brand: 'Lian Li',
    category: 'Case',
    price: 159.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '426 mm', 'Max CPU Cooler Height': '167 mm', 'Side Panel': 'Tempered Glass' },
    compatibility: { formFactor: 'ATX', maxGpuLength: 426, maxCoolerHeight: 167 }
  },
  {
    id: 'case-nzxt-h210',
    name: 'NZXT H210 Mini-ITX Tower Case',
    brand: 'NZXT',
    category: 'Case',
    price: 89.99,
    tdp: 0,
    specs: { 'Type': 'Mini-ITX Tower', 'Supported Motherboards': 'Mini-ITX', 'Max GPU Length': '325 mm', 'Max CPU Cooler Height': '165 mm' },
    compatibility: { formFactor: 'Mini-ITX', maxGpuLength: 325, maxCoolerHeight: 165 }
  },
  {
    id: 'case-corsair-4000d-airflow',
    name: 'Corsair 4000D Airflow ATX Mid Tower Case',
    brand: 'Corsair',
    category: 'Case',
    price: 104.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '360 mm', 'Max CPU Cooler Height': '170 mm' },
    compatibility: { formFactor: 'ATX', maxGpuLength: 360, maxCoolerHeight: 170 }
  },
  {
    id: 'case-fractal-design-north',
    name: 'Fractal Design North ATX Mid Tower Case',
    brand: 'Fractal Design',
    category: 'Case',
    price: 139.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '355 mm', 'Max CPU Cooler Height': '170 mm' },
    compatibility: { formFactor: 'ATX', maxGpuLength: 355, maxCoolerHeight: 170 }
  },
  {
    id: 'case-nzxt-h9-flow',
    name: 'NZXT H9 Flow ATX Mid Tower Case',
    brand: 'NZXT',
    category: 'Case',
    price: 159.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '435 mm', 'Max CPU Cooler Height': '165 mm' },
    compatibility: { formFactor: 'ATX', maxGpuLength: 435, maxCoolerHeight: 165 }
  },
  {
    id: 'case-coolermaster-td500-mesh',
    name: 'Cooler Master MasterBox TD500 Mesh ATX Mid Tower Case',
    brand: 'Cooler Master',
    category: 'Case',
    price: 99.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '410 mm', 'Max CPU Cooler Height': '165 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 410, maxCoolerHeight: 165 }
  },
  {
    id: 'case-phanteks-g360a',
    name: 'Phanteks Eclipse G360A ATX Mid Tower Case',
    brand: 'Phanteks',
    category: 'Case',
    price: 89.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '400 mm', 'Max CPU Cooler Height': '162 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 400, maxCoolerHeight: 162 }
  },
  {
    id: 'case-fractal-meshify-2',
    name: 'Fractal Design Meshify 2 ATX Mid Tower Case',
    brand: 'Fractal Design',
    category: 'Case',
    price: 159.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '467 mm', 'Max CPU Cooler Height': '185 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 467, maxCoolerHeight: 185 }
  },
  {
    id: 'case-corsair-5000d-airflow',
    name: 'Corsair 5000D Airflow ATX Mid Tower Case',
    brand: 'Corsair',
    category: 'Case',
    price: 149.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '400 mm', 'Max CPU Cooler Height': '170 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 400, maxCoolerHeight: 170 }
  },
  {
    id: 'case-hyte-y60',
    name: 'HYTE Y60 ATX Mid Tower Case',
    brand: 'HYTE',
    category: 'Case',
    price: 199.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '375 mm', 'Max CPU Cooler Height': '160 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 375, maxCoolerHeight: 160 }
  },
  {
    id: 'case-bequiet-500dx',
    name: 'be quiet! Pure Base 500DX ATX Mid Tower Case',
    brand: 'be quiet!',
    category: 'Case',
    price: 99.90,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '369 mm', 'Max CPU Cooler Height': '190 mm' },
    compatibility: { formFactor: 'ATX', maxGpuLength: 369, maxCoolerHeight: 190 }
  },
  {
    id: 'case-lianli-lancool-216',
    name: 'Lian Li LANCOOL 216 ATX Mid Tower Case',
    brand: 'Lian Li',
    category: 'Case',
    price: 99.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '392 mm', 'Max CPU Cooler Height': '180 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 392, maxCoolerHeight: 180 }
  },
  {
    id: 'case-nzxt-h7-flow',
    name: 'NZXT H7 Flow ATX Mid Tower Case',
    brand: 'NZXT',
    category: 'Case',
    price: 129.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '400 mm', 'Max CPU Cooler Height': '185 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 400, maxCoolerHeight: 185 }
  },
  {
    id: 'case-thermaltake-tower-500',
    name: 'Thermaltake The Tower 500 ATX Mid Tower Case',
    brand: 'Thermaltake',
    category: 'Case',
    price: 149.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '355 mm', 'Max CPU Cooler Height': '275 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 355, maxCoolerHeight: 275 }
  },
  {
    id: 'case-montech-air-903-max',
    name: 'Montech AIR 903 MAX ATX Mid Tower Case',
    brand: 'Montech',
    category: 'Case',
    price: 75.00,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '400 mm', 'Max CPU Cooler Height': '180 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 400, maxCoolerHeight: 180 }
  },
  {
    id: 'case-fractal-torrent',
    name: 'Fractal Design Torrent ATX Mid Tower Case',
    brand: 'Fractal Design',
    category: 'Case',
    price: 189.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '423 mm', 'Max CPU Cooler Height': '188 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 423, maxCoolerHeight: 188 }
  },
  {
    id: 'case-asus-rog-helios',
    name: 'ASUS ROG Strix Helios ATX Mid Tower Case',
    brand: 'ASUS',
    category: 'Case',
    price: 299.99,
    tdp: 0,
    specs: { 'Type': 'ATX Mid Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '450 mm', 'Max CPU Cooler Height': '190 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 450, maxCoolerHeight: 190 }
  },
  {
    id: 'case-lianli-a4-h2o',
    name: 'Lian Li A4-H20 X4 Mini-ITX Tower Case',
    brand: 'Lian Li',
    category: 'Case',
    price: 154.99,
    tdp: 0,
    specs: { 'Type': 'Mini-ITX Tower', 'Supported Motherboards': 'Mini-ITX', 'Max GPU Length': '322 mm', 'Max CPU Cooler Height': '55 mm' },
    compatibility: { formFactor: 'Mini-ITX', maxGpuLength: 322, maxCoolerHeight: 55 }
  },
  {
    id: 'case-coolermaster-nr200p',
    name: 'Cooler Master MasterBox NR200P Mini-ITX Tower Case',
    brand: 'Cooler Master',
    category: 'Case',
    price: 114.99,
    tdp: 0,
    specs: { 'Type': 'Mini-ITX Tower', 'Supported Motherboards': 'Mini-DTX, Mini-ITX', 'Max GPU Length': '330 mm', 'Max CPU Cooler Height': '155 mm' },
    compatibility: { formFactor: 'Mini-ITX', maxGpuLength: 330, maxCoolerHeight: 155 }
  },
  {
    id: 'case-fractal-terra',
    name: 'Fractal Design Terra Mini-ITX Tower Case',
    brand: 'Fractal Design',
    category: 'Case',
    price: 179.99,
    tdp: 0,
    specs: { 'Type': 'Mini-ITX Tower', 'Supported Motherboards': 'Mini-ITX', 'Max GPU Length': '322 mm', 'Max CPU Cooler Height': '77 mm' },
    compatibility: { formFactor: 'Mini-ITX', maxGpuLength: 322, maxCoolerHeight: 77 }
  },
  {
    id: 'case-ssupd-meshlicious',
    name: 'SSUPD Meshlicious Mini-ITX Tower Case',
    brand: 'SSUPD',
    category: 'Case',
    price: 109.99,
    tdp: 0,
    specs: { 'Type': 'Mini-ITX Tower', 'Supported Motherboards': 'Mini-ITX', 'Max GPU Length': '336 mm', 'Max CPU Cooler Height': '73 mm' },
    compatibility: { formFactor: 'Mini-ITX', maxGpuLength: 336, maxCoolerHeight: 73 }
  },
  {
    id: 'case-phanteks-nv7',
    name: 'Phanteks NV7 ATX Full Tower Case',
    brand: 'Phanteks',
    category: 'Case',
    price: 219.99,
    tdp: 0,
    specs: { 'Type': 'ATX Full Tower', 'Supported Motherboards': 'E-ATX, ATX, Micro-ATX, Mini-ITX', 'Max GPU Length': '450 mm', 'Max CPU Cooler Height': '185 mm' },
    compatibility: { formFactor: 'E-ATX', maxGpuLength: 450, maxCoolerHeight: 185 }
  },

  // ==================== POWER SUPPLIES ====================
  {
    id: 'psu-corsair-rm850x',
    name: 'Corsair RM850x (2021) 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'Corsair',
    category: 'Power Supply',
    price: 149.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-evga-supernova-850-gt',
    name: 'EVGA SuperNOVA 850 GT 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'EVGA',
    category: 'Power Supply',
    price: 129.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-corsair-rm1000x',
    name: 'Corsair RM1000x (2021) 1000 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'Corsair',
    category: 'Power Supply',
    price: 189.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-seasonic-focus-gx-850',
    name: 'SeaSonic FOCUS GX 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'SeaSonic',
    category: 'Power Supply',
    price: 139.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-msi-mpg-a850g',
    name: 'MSI MPG A850G PCIE5 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'MSI',
    category: 'Power Supply',
    price: 144.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-corsair-sf750',
    name: 'Corsair SF750 750 W 80+ Platinum Fully Modular SFX Power Supply',
    brand: 'Corsair',
    category: 'Power Supply',
    price: 169.99,
    tdp: 0,
    specs: { 'Type': 'SFX', 'Efficiency Rating': '80+ Platinum', 'Wattage': '750 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 750, psuEffRating: '80+ Platinum' }
  },
  {
    id: 'psu-thermaltake-toughpower-gf3-850',
    name: 'Thermaltake Toughpower GF3 TT Premium 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'Thermaltake',
    category: 'Power Supply',
    price: 139.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-bequiet-straight-power-12-1000',
    name: 'be quiet! Straight Power 12 1000 W 80+ Platinum Fully Modular ATX Power Supply',
    brand: 'be quiet!',
    category: 'Power Supply',
    price: 209.90,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Platinum', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Platinum' }
  },
  {
    id: 'psu-evga-supernova-1000-g6',
    name: 'EVGA SuperNOVA 1000 G6 1000 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'EVGA',
    category: 'Power Supply',
    price: 199.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-corsair-cx650m',
    name: 'Corsair CX650M (2021) 650 W 80+ Bronze Semi-modular ATX Power Supply',
    brand: 'Corsair',
    category: 'Power Supply',
    price: 79.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Bronze', 'Wattage': '650 W', 'Modular': 'Semi' },
    compatibility: { wattageOutput: 650, psuEffRating: '80+ Bronze' }
  },
  {
    id: 'psu-nzxt-c850',
    name: 'NZXT C850 (2022) 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'NZXT',
    category: 'Power Supply',
    price: 139.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-coolermaster-v850-sfx',
    name: 'Cooler Master V850 SFX GOLD 850 W 80+ Gold Fully Modular SFX Power Supply',
    brand: 'Cooler Master',
    category: 'Power Supply',
    price: 144.99,
    tdp: 0,
    specs: { 'Type': 'SFX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-asus-rog-thor-1000p2',
    name: 'ASUS ROG THOR 1000P2 Gaming 1000 W 80+ Platinum Fully Modular ATX Power Supply',
    brand: 'ASUS',
    category: 'Power Supply',
    price: 299.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Platinum', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Platinum' }
  },
  {
    id: 'psu-lianli-sp850',
    name: 'Lian Li SP 850 W 80+ Gold Fully Modular SFX Power Supply',
    brand: 'Lian Li',
    category: 'Power Supply',
    price: 149.99,
    tdp: 0,
    specs: { 'Type': 'SFX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-seasonic-prime-tx-1000',
    name: 'SeaSonic PRIME TX-1000 1000 W 80+ Titanium Fully Modular ATX Power Supply',
    brand: 'SeaSonic',
    category: 'Power Supply',
    price: 329.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Titanium', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Titanium' }
  },
  {
    id: 'psu-silverstone-sx1000',
    name: 'Silverstone SX1000-LPT 1000 W 80+ Platinum Fully Modular SFX-L Power Supply',
    brand: 'Silverstone',
    category: 'Power Supply',
    price: 279.99,
    tdp: 0,
    specs: { 'Type': 'SFX-L', 'Efficiency Rating': '80+ Platinum', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Platinum' }
  },
  {
    id: 'psu-xpg-core-reactor-850',
    name: 'ADATA XPG CORE Reactor 850 850 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'ADATA',
    category: 'Power Supply',
    price: 119.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '850 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 850, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-fsp-hydro-g-pro-1000',
    name: 'FSP Group Hydro G Pro 1000 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'FSP Group',
    category: 'Power Supply',
    price: 159.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-deepcool-pq1000m',
    name: 'Deepcool PQ1000M 1000 W 80+ Gold Fully Modular ATX Power Supply',
    brand: 'Deepcool',
    category: 'Power Supply',
    price: 149.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Gold', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Gold' }
  },
  {
    id: 'psu-super-flower-leadex-1000',
    name: 'Super Flower Leadex Platinum SE 1000 W 80+ Platinum Fully Modular ATX Power Supply',
    brand: 'Super Flower',
    category: 'Power Supply',
    price: 189.99,
    tdp: 0,
    specs: { 'Type': 'ATX', 'Efficiency Rating': '80+ Platinum', 'Wattage': '1000 W', 'Modular': 'Full' },
    compatibility: { wattageOutput: 1000, psuEffRating: '80+ Platinum' }
  },

  // ==================== CPU COOLERS ====================
  {
    id: 'cooler-noctua-nhd15',
    name: 'Noctua NH-D15 chromax.black Dual-Tower Cooler',
    brand: 'Noctua',
    category: 'CPU Cooler',
    price: 119.95,
    tdp: 10,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '165 mm', 'Fan RPM': '300 - 1500 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 165, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-bequiet-dark-rock-pro-4',
    name: 'be quiet! Dark Rock Pro 4 Air Cooler',
    brand: 'be quiet!',
    category: 'CPU Cooler',
    price: 89.90,
    tdp: 10,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '163 mm', 'Fan RPM': '1500 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 163, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-coolermaster-hyper-212',
    name: 'Cooler Master Hyper 212 Black Edition',
    brand: 'Cooler Master',
    category: 'CPU Cooler',
    price: 44.99,
    tdp: 5,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '159 mm', 'Fan RPM': '600 - 2000 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 159, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-deepcool-ak620',
    name: 'Deepcool AK620 High-Performance CPU Cooler',
    brand: 'Deepcool',
    category: 'CPU Cooler',
    price: 64.99,
    tdp: 7,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '160 mm', 'Fan RPM': '500 - 1850 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 160, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-thermalright-peerless-assassin-120-se',
    name: 'Thermalright Peerless Assassin 120 SE',
    brand: 'Thermalright',
    category: 'CPU Cooler',
    price: 35.90,
    tdp: 6,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '155 mm', 'Fan RPM': '1550 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 155, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-scythe-fuma-2-rev-b',
    name: 'Scythe Fuma 2 Rev.B',
    brand: 'Scythe',
    category: 'CPU Cooler',
    price: 65.99,
    tdp: 6,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '155 mm', 'Fan RPM': '300 - 1500 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 155, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-id-cooling-se-224-xts',
    name: 'ID-COOLING SE-224-XTS CPU Cooler',
    brand: 'ID-COOLING',
    category: 'CPU Cooler',
    price: 29.99,
    tdp: 5,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '154 mm', 'Fan RPM': '600 - 1500 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 154, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-arctic-freezer-34-esports-duo',
    name: 'ARCTIC Freezer 34 eSports DUO',
    brand: 'ARCTIC',
    category: 'CPU Cooler',
    price: 54.99,
    tdp: 6,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '157 mm', 'Fan RPM': '200 - 2100 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 157, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-noctua-nh-u12s-redux',
    name: 'Noctua NH-U12S redux',
    brand: 'Noctua',
    category: 'CPU Cooler',
    price: 54.95,
    tdp: 6,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '158 mm', 'Fan RPM': '450 - 1700 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 158, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-bequiet-pure-rock-2',
    name: 'be quiet! Pure Rock 2 Black',
    brand: 'be quiet!',
    category: 'CPU Cooler',
    price: 44.90,
    tdp: 5,
    specs: { 'Type': 'Air Cooler', 'Heatsink Height': '155 mm', 'Fan RPM': '1500 RPM', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 155, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-arctic-liquid-freezer-ii-240',
    name: 'ARCTIC Liquid Freezer II 240 AIO',
    brand: 'ARCTIC',
    category: 'CPU Cooler',
    price: 97.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-corsair-icue-h150i-elite',
    name: 'Corsair iCUE H150i ELITE CAPELLIX XT',
    brand: 'Corsair',
    category: 'CPU Cooler',
    price: 219.99,
    tdp: 20,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '360 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-nzxt-kraken-x63',
    name: 'NZXT Kraken X63 280mm AIO',
    brand: 'NZXT',
    category: 'CPU Cooler',
    price: 149.99,
    tdp: 18,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '280 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-asus-rog-strix-lc-ii-360',
    name: 'ASUS ROG Strix LC II 360 AIO Liquid Cooler',
    brand: 'ASUS',
    category: 'CPU Cooler',
    price: 239.99,
    tdp: 20,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '360 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-lianli-galahad-240',
    name: 'Lian Li Galahad AIO 240 RGB',
    brand: 'Lian Li',
    category: 'CPU Cooler',
    price: 119.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-coolermaster-ml240l-v2',
    name: 'Cooler Master MasterLiquid ML240L V2 RGB',
    brand: 'Cooler Master',
    category: 'CPU Cooler',
    price: 79.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-deepcool-ls720',
    name: 'Deepcool LS720 360mm AIO Liquid Cooler',
    brand: 'Deepcool',
    category: 'CPU Cooler',
    price: 139.99,
    tdp: 20,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '360 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-msi-coreliquid-240r-v2',
    name: 'MSI MAG CORELIQUID 240R V2',
    brand: 'MSI',
    category: 'CPU Cooler',
    price: 109.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-phanteks-glacier-one-240mph',
    name: 'Phanteks Glacier One 240MPH',
    brand: 'Phanteks',
    category: 'CPU Cooler',
    price: 149.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  },
  {
    id: 'cooler-thermaltake-th240',
    name: 'Thermaltake TH240 ARGB Sync',
    brand: 'Thermaltake',
    category: 'CPU Cooler',
    price: 84.99,
    tdp: 15,
    specs: { 'Type': 'Liquid Cooler', 'Radiator Size': '240 mm', 'Supported Sockets': 'LGA1700, AM5, AM4' },
    compatibility: { coolerHeight: 55, socket: 'LGA1700,AM5,AM4' }
  }
];
