// Cuts people or clothes out of a plain background with Apple's Vision. Usage: cutout <in> <out.png>
import Vision
import CoreImage
import AppKit
let a = CommandLine.arguments
let img = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let h = VNImageRequestHandler(ciImage: img)
let r = VNGenerateForegroundInstanceMaskRequest()
try h.perform([r])
guard let o = r.results?.first else { print("nothing found"); exit(1) }
let buf = try o.generateMaskedImage(ofInstances: o.allInstances, from: h, croppedToInstancesExtent: false)
let ci = CIImage(cvPixelBuffer: buf)
try CIContext().writePNGRepresentation(of: ci, to: URL(fileURLWithPath: a[2]), format: .RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("instances", o.allInstances.count, Int(ci.extent.width), Int(ci.extent.height))
