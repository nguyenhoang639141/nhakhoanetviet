// usage: log('inside coolFunc', this, arguments);
// paulirish.com/2009/log-a-lightweight-wrapper-for-consolelog/
window.log = function f(){ log.history = log.history || []; log.history.push(arguments); if(this.console) { var args = arguments, newarr; args.callee = args.callee.caller; newarr = [].slice.call(args); if (typeof console.log === 'object') log.apply.call(console.log, console, newarr); else console.log.apply(console, newarr);}};

// make it safe to use console.log always
(function(a){function b(){}for(var c="assert,count,debug,dir,dirxml,error,exception,group,groupCollapsed,groupEnd,info,log,markTimeline,profile,profileEnd,time,timeEnd,trace,warn".split(","),d;!!(d=c.pop());){a[d]=a[d]||b;}})
(function(){try{console.log();return window.console;}catch(a){return (window.console={});}}());

(function($)
{
    $(window).load(function() {
        
            if($(".navbar-inverse")){
            offset_top = $(".navbar-inverse").offset().top
            processScroll(".navbar-inverse", "navbar-fixed-top", offset_top);
            $(window).scroll(function(){
                    processScroll(".navbar-inverse", "navbar-fixed-top", offset_top);
            });
            $('#to-the-top').click(function(e){
                    e.preventDefault();
                    $('body,html').animate({scrollTop: 0}, 800);
                    return false;
            });
	}
    });
	
})(jQuery);

// place any jQuery/helper plugins in here, instead of separate, slower script files.
function processScroll(element, eclass, offset_top, column, offset_end) {
	var scrollTop = jQuery(window).scrollTop();
	if(jQuery(element).height()< jQuery(window).height()){
		if (scrollTop >= offset_top) {
			jQuery(element).addClass(eclass);
		} else if (scrollTop <= offset_top) {
			jQuery(element).removeClass(eclass);
		}
		if(column){
			if(scrollTop + jQuery(element).height() > offset_end){
				jQuery(element).removeClass(eclass);
			}
		}
	}
}