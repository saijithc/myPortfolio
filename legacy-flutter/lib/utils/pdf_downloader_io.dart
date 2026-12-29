import 'dart:typed_data';

Future<bool> downloadPdf(Uint8List bytes, String fileName) async {
  // For non-web platforms, this is a stub
  // You can add platform-specific implementations using packages like
  // path_provider, share_plus, or open_filex if needed
  print('PDF download not yet implemented for this platform');
  return false;
}
