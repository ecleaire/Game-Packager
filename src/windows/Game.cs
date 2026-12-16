using System;
using System.IO;
using System.Drawing;
using System.Reflection;
using System.Windows.Forms;
using System.Threading.Tasks;
using System.Security.Cryptography;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
class Game {
 static readonly Assembly self=Assembly.GetExecutingAssembly();
 static byte[] Read(string n){using(var s=self.GetManifestResourceStream(n))using(var b=new MemoryStream()){s.CopyTo(b);return b.ToArray();}}
 static bool verify; static int status=1;
 [STAThread] static int Main(string[] args){
 verify=args.Length==1 && args[0]=="--verify";
 AppDomain.CurrentDomain.AssemblyResolve+=(sender,e)=>{
 string n=new AssemblyName(e.Name).Name;
 if(n=="Microsoft.Web.WebView2.Core"||n=="Microsoft.Web.WebView2.WinForms")return Assembly.Load(Read(n+".dll"));
 return null;};
 try{Application.EnableVisualStyles();Run();}catch(Exception e){Fail(e);}
 return status;
 }
 static void Fail(Exception e){if(!verify)MessageBox.Show(e.Message+"\nMicrosoft Edge WebView2 Runtime is required.","Game Packager");}
 [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.NoInlining)]
 static void Run(){
 byte[] game;
 using(var file=File.OpenRead(self.Location))
 using(var reader=new BinaryReader(file)){
   file.Seek(-8,SeekOrigin.End);
   int size=reader.ReadInt32();
   if(reader.ReadUInt32()!=0x314B5047 || size<32 || size>file.Length-8)throw new InvalidDataException("Game data missing");
   file.Seek(-8L-size,SeekOrigin.End);
   game=reader.ReadBytes(size);
 }
 var baseDir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"GamePackager");
 var dir=Path.Combine(baseDir,BitConverter.ToString(SHA256.Create().ComputeHash(game),0,10).Replace("-",""));
 var lib=Path.Combine(dir,"lib");
 Directory.CreateDirectory(lib);
 foreach(string name in new[]{"WebView2Loader.dll","LICENSE.txt","NOTICE.txt"}){
 var path=Path.Combine(lib,name);var bytes=Read(name);
 if(!File.Exists(path)||!System.Linq.Enumerable.SequenceEqual(File.ReadAllBytes(path),bytes))File.WriteAllBytes(path,bytes);
 }
 CoreWebView2Environment.SetLoaderDllFolderPath(lib);
 var f=new Form(){Text=Path.GetFileNameWithoutExtension(Application.ExecutablePath),ClientSize=new Size(960,720),StartPosition=FormStartPosition.CenterScreen,BackColor=Color.Black,Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath)};
 if(verify){f.ShowInTaskbar=false;f.Opacity=0;}
 var w=new WebView2(){Dock=DockStyle.Fill};
 f.Controls.Add(w);
 f.Shown+=async (sender,e)=>{
 try{
 var options=new CoreWebView2EnvironmentOptions();
 options.AdditionalBrowserArguments="--use-angle=d3d11-warp";
 var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(dir,"warp-profile"),options);
 await w.EnsureCoreWebView2Async(env);
 var c=w.CoreWebView2;const string url="https://game.invalid/";
 c.AddWebResourceRequestedFilter(url+"*",CoreWebView2WebResourceContext.All);
 c.WebResourceRequested+=(s,r)=>{if(r.Request.Uri==url)r.Response=env.CreateWebResourceResponse(new MemoryStream(game),200,"OK","Content-Type: text/html; charset=utf-8");};
 c.NewWindowRequested+=(s,r)=>r.Handled=true;
 c.NavigationStarting+=(s,r)=>{if(r.Uri!=url)r.Cancel=true;};
 bool full=false;
 var prev=FormWindowState.Normal;
 var bounds=f.Bounds;
 Action<bool> change=on=>{
 if(on==full)return;
 full=on;
 if(on){prev=f.WindowState;bounds=f.Bounds;var screen=Screen.FromControl(f);f.WindowState=FormWindowState.Normal;f.FormBorderStyle=FormBorderStyle.None;f.Bounds=screen.Bounds;}
 else{f.FormBorderStyle=FormBorderStyle.Sizable;f.WindowState=FormWindowState.Normal;f.Bounds=bounds;f.WindowState=prev;}
 c.ExecuteScriptAsync("document.body.classList.toggle('is-fullscreen',"+(on?"true":"false")+");document.querySelector('.fullscreen-button').title='"+(on?"全画面を解除 (Esc)":"全画面表示")+"';");
 };
 c.WebMessageReceived+=(s,r)=>{if(r.Source!=url)return;if(r.WebMessageAsJson=="\"gp-toggle\"")change(!full);if(r.WebMessageAsJson=="\"gp-exit\"")change(false);};
 await c.AddScriptToExecuteOnDocumentCreatedAsync(@"if(window===top){
 document.addEventListener('click',e=>{if(e.target.classList.contains('fullscreen-button')){e.preventDefault();e.stopImmediatePropagation();window.chrome.webview.postMessage('gp-toggle')}},true);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')window.chrome.webview.postMessage('gp-exit')},true);}");
 c.Navigate(url);w.Focus();
 if(verify){
 for(int i=0;i<60;i++){await Task.Delay(250);int count;if(int.TryParse(await c.ExecuteScriptAsync("window.vm?.runtime?.targets?.length || 0"),out count)&&count>0){status=0;break;}}
 f.Close();
 }else status=0;
 }catch(Exception ex){Fail(ex);f.Close();}
 };
 Application.Run(f);
 }
}



