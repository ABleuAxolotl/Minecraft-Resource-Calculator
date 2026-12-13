/* Marks browsers that support cross-document View Transitions, so css/transition.css can switch off the old fade-in.
   Does nothing elsewhere. */
(function(){
if("onpagereveal" in window||"PageRevealEvent" in window)document.documentElement.classList.add("vt");
})();
