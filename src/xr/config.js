/* XR_ENABLED gates the new mixed-reality path.
   Off unless this page is opened with ?xr=1 or localStorage XR_ENABLED is "1".
   The flat-screen game does not read this flag. */
(function(){
  var on=false;
  try{
    on=/(?:^\?|&)xr=1(?:&|$)/.test(location.search)||localStorage.getItem('XR_ENABLED')==='1';
  }catch(e){}
  globalThis.XR_ENABLED=on;
  globalThis.CorhavenXR=globalThis.CorhavenXR||{};
  CorhavenXR.ENABLED=on;
})();
