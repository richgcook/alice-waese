// Sanity crop / hotspot helpers (adapted from 517 Publica).
// - crop is applied at the CDN via @nuxt/image's sanity provider (`rect`)
// - hotspot is applied on the frontend via object-position, so it keeps
//   working with object-fit: cover at any screen ratio

const isValidCrop = (crop) =>
	crop && ['top', 'bottom', 'left', 'right'].every(k => typeof crop[k] === 'number')

const hasCrop = (crop) =>
	isValidCrop(crop) && (crop.top || crop.bottom || crop.left || crop.right)

const clamp = (n) => Math.max(0, Math.min(1, n))

// NuxtImg modifiers for a Sanity image ({ crop, hotspot })
export const buildImageModifiers = (image, { applyCrop = true } = {}) => {
	const img = toValue(image)
	return {
		...(applyCrop && hasCrop(img?.crop) && { crop: { ...img.crop } }),
	}
}

// Sanity stores the hotspot relative to the full, uncropped image.
// When the crop is applied, remap it into the cropped image's coordinates.
export const imageHotspotStyle = (image, { applyCrop = true } = {}) => {
	const img = toValue(image)
	const h = img?.hotspot
	if (!h || typeof h.x !== 'number' || typeof h.y !== 'number') return undefined

	let { x, y } = h
	if (applyCrop && hasCrop(img.crop)) {
		const { top, bottom, left, right } = img.crop
		const w = 1 - left - right
		const ht = 1 - top - bottom
		if (w > 0) x = (x - left) / w
		if (ht > 0) y = (y - top) / ht
	}
	return { objectPosition: `${clamp(x) * 100}% ${clamp(y) * 100}%` }
}

// Aspect ratio (w / h) of the image after cropping
export const croppedImageRatio = (image, { applyCrop = true } = {}) => {
	const img = toValue(image)
	const ratio = img?.asset?.ratio
	if (!ratio) return null
	if (!applyCrop || !hasCrop(img.crop)) return ratio
	const { top, bottom, left, right } = img.crop
	const w = 1 - left - right
	const h = 1 - top - bottom
	return w > 0 && h > 0 ? ratio * (w / h) : ratio
}

// Orientation of the image after cropping
export const croppedImageOrientation = (image, opts) => {
	const img = toValue(image)
	const r = croppedImageRatio(img, opts)
	if (!r) return img?.asset?.orientation
	if (Math.abs(r - 1) < 0.01) return 'square'
	return r > 1 ? 'landscape' : 'portrait'
}

export const useImageModifiers = (image, { applyCrop = true } = {}) => {
	return computed(() => {
		const img = typeof image === 'function' ? image() : image
		return buildImageModifiers(img, { applyCrop: toValue(applyCrop) })
	})
}
