<script setup lang="ts">
// import { ref, onMounted } from 'vue';
import { component as viewer } from 'v-viewer';
// import { fetchData } from '@/utils';
import { InfoIcon } from '@lucide/vue';
import avatars from '@/data/avatars.json';
</script>

<template>
	<div class="p-4 overflow-y-auto h-full">
		<span class="p-2 inline-flex items-center gap-2 bg-gray-800 rounded-sm">
			<InfoIcon /> 所有附件均以
			<a class="text-blue-500 hover:underline" href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC
				4.0</a>
			协议许可
		</span>

		<viewer class="mt-4 flex flex-wrap gap-4">
			<template v-for="avatar in avatars" :key="avatar.platform">
				<Tippy placement="bottom">
					<div class="relative flex flex-col items-center hover:*:last:block">
						<img class="w-32 h-32" :src="avatar.url" />
						<span class="w-full text-center text-xs">{{ avatar.platform }}</span>
					</div>
					<template #content>
						<div class="flex flex-col text-sm">
							<span>{{ avatar.platform }}</span>
							<span>{{ avatar.size }}px</span>
						</div>
					</template>
				</Tippy>
			</template>
		</viewer>
	</div>
</template>