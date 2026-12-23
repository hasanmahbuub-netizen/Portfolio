// Loads the built site (npm run preview -- --port 5198) in Safari's engine and photographs it.
// swiftc -O tools/webkit.swift -o <work dir>/webkit && <work dir>/webkit <out folder> <width> <height> <stop> <stop> ...   A stop is 900 or #stacks+900. It ignores the mouse, so real scrolling cannot disturb it.
import WebKit
let a = CommandLine.arguments, out = a[1], W = Double(a[2])!, H = Double(a[3])!, stops = Array(a[4...])
let app = NSApplication.shared; app.setActivationPolicy(.accessory)
let cfg = WKWebViewConfiguration(); let v = WKWebView(frame: NSRect(x: 0, y: 0, width: W, height: H), configuration: cfg)
let win = NSWindow(contentRect: v.frame, styleMask: [.borderless], backing: .buffered, defer: false); win.contentView = v; win.ignoresMouseEvents = true; win.orderBack(nil)
v.configuration.userContentController.addUserScript(WKUserScript(source: "window.__e=[];addEventListener('error',e=>__e.push(e.message));addEventListener('unhandledrejection',e=>__e.push(String(e.reason)));", injectionTime: .atDocumentStart, forMainFrameOnly: true))
v.load(URLRequest(url: URL(string: "http://localhost:5198/")!))
@MainActor func go() async {
  try? await Task.sleep(nanoseconds: 5_000_000_000)
  for (i, s) in stops.enumerated() {
    let js = "const s='\(s)';let y=+s;if(s[0]==='#'){const [q,o]=s.split('+');y=document.querySelector(q).getBoundingClientRect().top+scrollY+(+o||0)};scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,2600));const c=document.querySelector('.hero canvas');return JSON.stringify([scrollY,document.visibilityState,c&&c.style.opacity,document.documentElement.scrollWidth>innerWidth,__e])"
    do { print(s, try await v.callAsyncJavaScript(js, contentWorld: .page) ?? "nil") } catch { print(s, "ERR", error) }
    let img = try? await v.takeSnapshot(configuration: nil)
    if let t = img?.tiffRepresentation, let r = NSBitmapImageRep(data: t) { try? r.representation(using: .png, properties: [:])?.write(to: URL(fileURLWithPath: "\(out)/\(i).png")) }
  }
  exit(0)
}
Task { await go() }
DispatchQueue.main.asyncAfter(deadline: .now() + 60) { print("timeout"); exit(1) }
app.run()
