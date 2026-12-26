Pod::Spec.new do |s|
  s.name         = 'react-native-document-reader'
  s.version      = '9.13.1561-rc'
  s.summary      = 'Regula React Native plugin.'
  s.license      = 'commercial'
  s.authors      = { 'RegulaForensics' => 'support@regulaforensics.com' }
  s.homepage     = 'https://regulaforensics.com'
  s.source       = { :path => '.' }
  s.ios.deployment_target = '16.0'
  s.source_files = [ 'ios/*.swift', 'ios/RN*.mm' ]
  s.exclude_files = [ 'ios/CDVDocumentReader.swift' ]
  s.dependency 'DocumentReaderStage', '9.13.7656'
  install_modules_dependencies(s)
end
