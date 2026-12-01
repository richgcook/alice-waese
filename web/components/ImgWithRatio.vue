<template>
	<div class="image">
		<NuxtImg 
			:src="src" 
			:alt="alt"
			:data-orientation="orientation"
			:sizes="sizes"
			:loading="loading"
			:fetchpriority="priority"
			:preload="preload"
			:modifiers="modifiers"
			:style="imgStyle"
		/>
	</div>
</template>

<script setup>

const props = defineProps({
	src: String,
	alt: String,
	sizes: String,
	orientation: String,
	loading: {
		type: String,
		default: 'lazy'
	},
	priority: {
		type: String,
		default: null
	},
	preload: {
		type: Boolean,
		default: false
	},
	ratio: {
		type: [Number, String],
		default: null
	},
	/** Sanity crop { top, bottom, left, right } (0–1). Applied at the CDN. */
	crop: {
		type: Object,
		default: null
	},
	/** Sanity hotspot { x, y } (0–1). Sets object-position so the hotspot stays visible when covered. */
	hotspot: {
		type: Object,
		default: null
	},
})

const modifiers = computed(() => buildImageModifiers({ crop: props.crop }))

const imgStyle = computed(() => imageHotspotStyle({ crop: props.crop, hotspot: props.hotspot }))

</script>

<style scoped lang="scss">

div.image {
	position: relative;
	aspect-ratio: v-bind(ratio);
	img {
		position: absolute;
		inset: 0;
		height: 100%;
		width: 100%;
		object-fit: cover;
	}
}

</style>