<template>
	<div class="media-layout" :data-layout="context?._type == 'product' ? 'portrait' : croppedImageOrientation(media[0].image)" :data-type="context?._type">
		<div class="media">
			<div v-for="(item, index) in media" :key="index" class="item" :data-orientation="croppedImageOrientation(item?.image)">
				<template v-if="useBlockType(item._type) == 'image'">
					<div class="image-block">
						<NuxtImg 
							:src="item.image.assetRef" 
							:alt="item.image.alt"
							:modifiers="buildImageModifiers(item.image)"
							:style="imageHotspotStyle(item.image)"
							sizes="100vw tablet-portrait:80vw"
							loading="eager"
							preload
							v-if="item.image?.asset"
						/>
					</div>
				</template>
			</div>
		</div>
		<div class="caption" :class="{ '--has-text': context.description?.length }">
			<h3 class="title">{{ context.title }}</h3>
			<RichText :blocks="context.description" v-if="context.description?.length" />
		</div>
	</div>
</template>

<script setup>

const props = defineProps({
	media: Array,
	context: Object,
})

</script>

<style lang="scss" scoped>

div.media-layout {
	position: relative;
	@include media('phone') {
		display: grid;
		grid-template-rows: 1fr auto;
		row-gap: 35px;
		height: 100vh;
		@supports (height: 100dvh) {
			height: 100dvh;
		}
	}
	&[data-layout="portrait"] {
		@include media('phone') {
			padding-bottom: 36px;
		}
		div.media {
			div.item {
				grid-column: 1 / span 16;
				@include media('phone') {
					grid-column: 1 / -1;
				}
			}
		}
		div.caption {
			@include max-width-grid-columns(28, 12, '20px', 'width');
			@include media('phone') {
				width: auto;
			}
		}
	}
	&[data-layout="landscape"] {
		@include media('phone') {
			padding: calc(85px + 35px) 0 36px 0;
		}
		div.media {
			div.item {
				grid-column: 1 / span 21;
				@include media('phone') {
					grid-column: 1 / -1;
				}
				div.image-block {
					img {
						@include media('phone') {
							object-fit: contain;
						}
					}
				}
			}
		}
		div.caption {
			@include max-width-grid-columns(28, 7, '20px', 'width');
			@include media('phone') {
				width: auto;
			}
		}
	}
	&[data-type="artwork"] {
		div.caption {
			@include media('phone') {
				text-align: center;
				padding: 0 calc(78px + 35px);
			}
		}
	}
	div.media {
		scroll-snap-type: y mandatory;
		position: relative;
		overflow-y: auto;
		display: grid;
		grid-template-columns: repeat(28, 1fr);
		column-gap: 20px;
		height: 100vh;
		@supports (height: 100dvh) {
			height: 100dvh;
		}
		@include media('phone') {
			scroll-snap-type: x mandatory;
			display: flex;
			flex-flow: row nowrap;
			column-gap: 0;
			height: 100%;
			grid-column: 1 / -1;
			/*
			&::-webkit-scrollbar {
				width: 5px;
			}
			&::-webkit-scrollbar-track {
				background: red;
			}
			&::-webkit-scrollbar-thumb {
				background: yellow;
			}
			*/
		}
		div.item {
			scroll-snap-align: start;
			position: sticky;
			top: 0;
			min-height: 100vh;
			@supports (min-height: 100dvh) {
				min-height: 100dvh;
			}
			@include media('phone') {
				height: 100%;
				width: 100%;
				min-height: 0;
				flex-shrink: 0;
				position: relative;
			}
			div.image-block {
				position: absolute;
				inset: 0;
				height: 100%;
				width: 100%;
				img {
					position: absolute;
					inset: 0;
					height: 100%;
					width: 100%;
					object-fit: cover;
				}
			}
		}
	}
	div.caption {
		position: absolute;
		bottom: 0;
		right: 0;
		display: grid;
		row-gap: 1em;
		align-items: flex-end;
		align-content: flex-end;
		padding-bottom: 50px;
		padding: 0 30px 50px 30px;
		@include media('phone') {
			position: relative;
			height: auto;
			min-height: 4.9em;
        	align-content: flex-start;
			padding: 0 35px 0 calc(78px + 35px);
		}
		&.--has-text {
			@include media('phone') {
				text-align: left;
				min-height: auto;
				align-content: flex-end;
			}
			:deep(div.text) {
				padding-left: 65px;
				@include media('phone') {
					padding-left: 30px;
				}
			}
		}
		h3.title {
			text-transform: uppercase;
		}
	}
}

</style>