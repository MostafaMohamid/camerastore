export type ColorOption = {
  name: string
  swatch: string
}

export type Product = {
  id: string
  name: string
  description: string
  image: string
  icon: string
  badge?: string
  colors: ColorOption[]
  price: number
  originalPrice?: number
}

export type ExtraItem = {
  id: string
  group: 'sensors' | 'accessories'
  name: string
  icon: string
  price: number
  originalPrice?: number
  free?: boolean
  required?: boolean
}

const WHITE: ColorOption = { name: 'White', swatch: '#f5f5f5' }
const GREY: ColorOption = { name: 'Grey', swatch: '#9ca3af' }
const BLACK: ColorOption = { name: 'Black', swatch: '#1f2937' }

export const products: Product[] = [
  {
    id: 'cam-v4',
    name: 'Wyze Cam v4',
    description: 'The clearest Wyze Cam ever made.',
    image: '/products/cam-v4.png',
    icon: 'fa-video',
    badge: 'Save 22%',
    colors: [WHITE, GREY, BLACK],
    price: 27.98,
    originalPrice: 35.98,
  },
  {
    id: 'cam-pan-v3',
    name: 'Wyze Cam Pan v3',
    description: '360° pan and 180° tilt security camera.',
    image: '/products/cam-pan-v3.png',
    icon: 'fa-camera',
    badge: 'Save 12%',
    colors: [WHITE, BLACK],
    price: 34.98,
    originalPrice: 39.98,
  },
  {
    id: 'cam-floodlight-v2',
    name: 'Wyze Cam Floodlight v2',
    description: '2K floodlight camera with a 160° wide-angle view for your garage.',
    image: '/products/floodlight.png',
    icon: 'fa-lightbulb',
    badge: 'Save 22%',
    colors: [],
    price: 69.98,
    originalPrice: 89.98,
  },
  {
    id: 'duo-cam-doorbell',
    name: 'Wyze Duo Cam Doorbell',
    description: 'Two cameras. Two views. Double the porch protection.',
    image: '/products/doorbell.png',
    icon: 'fa-bell',
    colors: [],
    price: 69.98,
  },
  {
    id: 'battery-cam-pro',
    name: 'Wyze Battery Cam Pro',
    description:
      'Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed.',
    image: '/products/battery-cam.png',
    icon: 'fa-camera-retro',
    colors: [WHITE, BLACK],
    price: 89.98,
  },
]

export const extras: ExtraItem[] = [
  {
    id: 'motion',
    group: 'sensors',
    name: 'Wyze Sense Motion Sensor',
    icon: 'fa-wifi',
    price: 29.99,
  },
  {
    id: 'hub',
    group: 'sensors',
    name: 'Wyze Sense Hub (Required)',
    icon: 'fa-hard-drive',
    price: 0,
    originalPrice: 29.92,
    free: true,
    required: true,
  },
  {
    id: 'microsd',
    group: 'accessories',
    name: 'Wyze MicroSD Card (256GB)',
    icon: 'fa-sd-card',
    price: 20.98,
  },
]

export const plan = {
  id: 'cam-unlimited',
  name: 'Cam',
  highlight: 'Unlimited',
  icon: 'fa-shield-halved',
  price: 9.99,
  originalPrice: 12.99,
}

export const shipping = {
  name: 'Fast Shipping',
  icon: 'fa-truck-fast',
  price: 0,
  originalPrice: 5.99,
}

export type Step = {
  id: string
  order: number
  label: string
  icon: string
  kind: 'plan' | 'sensors' | 'accessories'
}

export const steps: Step[] = [
  { id: 'plan', order: 2, label: 'Choose your plan', icon: 'fa-shield-halved', kind: 'plan' },
  { id: 'sensors', order: 3, label: 'Choose your sensors', icon: 'fa-microchip', kind: 'sensors' },
  {
    id: 'protection',
    order: 4,
    label: 'Add extra protection',
    icon: 'fa-border-all',
    kind: 'accessories',
  },
]

/* ---- Initial seed state (matches the shipped design) ---- */

export type CameraQty = Record<string, Record<string, number>>

export const initialCameraQty: CameraQty = {
  'cam-v4': { White: 1 },
  'cam-pan-v3': { White: 2 },
}

export const initialExtraQty: Record<string, number> = {
  motion: 2,
  hub: 1,
  microsd: 2,
}

/** The variant a product card starts on: first color, or "default" for no-variant products. */
export const defaultVariant = (product: Product) =>
  product.colors[0]?.name ?? 'default'
