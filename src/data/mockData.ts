import { Item } from '../types';

export const MOCK_ITEMS: Item[] = [
  {
    id: '1',
    name: 'Package #1001',
    subtitle: 'Express delivery service',
    imageUri: 'https://picsum.photos/seed/package1/300/200',
    driver: 'Carlos Mendoza',
    route: 'North Route',
    status: 'Delivered',
  },

  {
    id: '2',
    name: 'Package #1002',
    subtitle: 'Fragile package delivery',
    imageUri: 'https://picsum.photos/seed/package2/300/200',
    driver: 'Laura Gómez',
    route: 'Airport Route',
    status: 'In Transit',
  },

  {
    id: '3',
    name: 'Package #1003',
    subtitle: 'Business documents',
    imageUri: 'https://picsum.photos/seed/package3/300/200',
    driver: 'Andrés Torres',
    route: 'South Route',
    status: 'Pending',
  },

  {
    id: '4',
    name: 'Package #1004',
    subtitle: 'Same day delivery',
    imageUri: 'https://picsum.photos/seed/package4/300/200',
    driver: 'María López',
    route: 'Central Route',
    status: 'Delivered',
  },
];