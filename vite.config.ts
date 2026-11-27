import type { UserConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';

export default <UserConfig>{
	resolve: {
		alias: {
			'@': '/src',
			'@daidr/minecraft-skin-renderer': '/vendors/@nightdream-cn/mc-skin-renderer'
		}
	},
	plugins: [vue(), tailwindcss()],
};