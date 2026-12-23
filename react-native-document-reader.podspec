Pod::Spec.new do |s|
  s.name         = 'react-native-document-reader'
  s.version      = '9.12.1552-nightly'
  s.summary      = 'Regula React Native plugin.'
  s.license      = 'commercial'
  s.authors      = { 'RegulaForensics' => 'support@regulaforensics.com' }
  s.homepage     = 'https://regulaforensics.com'
  s.source       = { :path => '.' }
  s.ios.deployment_target = '16.0'
  s.source_files = [ 'ios/*.swift', 'ios/RN*.mm' ]
  s.exclude_files = [ 'ios/CDVDocumentReader.swift' ]
  s.dependency 'DocumentReaderNightly', '9.12.7647'
  install_modules_dependencies(s)
end
