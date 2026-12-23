import Vision; import CoreImage; import AppKit
let a = CommandLine.arguments
let img = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let r = VNGeneratePersonSegmentationRequest(); r.qualityLevel = .accurate; r.outputPixelFormat = kCVPixelFormatType_OneComponent8
try VNImageRequestHandler(ciImage: img).perform([r])
var m = CIImage(cvPixelBuffer: r.results!.first!.pixelBuffer)
m = m.transformed(by: CGAffineTransform(scaleX: img.extent.width/m.extent.width, y: img.extent.height/m.extent.height))
let rep = NSBitmapImageRep(ciImage: m); try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: a[2]))
