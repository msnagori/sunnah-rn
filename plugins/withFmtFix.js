const { withPodfile } = require('@expo/config-plugins');

module.exports = function withFmtFix(config) {
  return withPodfile(config, (config) => {
    let podfile = config.modResults.contents;

    const cxxFix = `
    installer.pods_project.targets.each do |target|
      target.build_configurations.each do |config|
        if target.name == 'fmt'
          config.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'c++17'
        else
          config.build_settings['CLANG_CXX_LANGUAGE_STANDARD'] = 'c++20'
        end
        config.build_settings['CLANG_CXX_LIBRARY'] = 'libc++'
      end
    end`;

    // Only add if not already present
    if (!podfile.includes('CLANG_CXX_LANGUAGE_STANDARD')) {
      // Inject into the post_install block right after react_native_post_install is called
      podfile = podfile.replace(
        /react_native_post_install\([\s\S]*?\n\s*\)/,
        (match) => `${match}\n${cxxFix}`
      );
      config.modResults.contents = podfile;
    }

    return config;
  });
};