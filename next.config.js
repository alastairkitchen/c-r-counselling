// next.config.js
/** @type {import('next').NextConfig} */
module.exports = {
	transpilePackages: ['@glidejs/glide'],
	turbopack: {
		rules: {
			'*.svg': {
				loaders: ['@svgr/webpack'],
				as: '*.js',
			},
		},
	},
	webpack: (config) => {
		config.module.rules.push({
			test: /\.svg$/,
			use: ['@svgr/webpack']
		})

		return config
	}
};
