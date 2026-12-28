// $(window).scroll(function() {
//   if ($(this).scrollTop() > 100){
//       $('header').addClass("sticky");
//       // $('.home_Header').addClass("sticky");
//   }
//   else{
//       $('header').removeClass("sticky");
//       // $('.home_Header').removeClass("sticky");
//   }
// });

//stickey-end--///


// AOS.init({
//     offset: 100, // offset (in px) from the original trigger point
//       delay: 0, // values from 0 to 3000, with step 50ms
//       duration: 1200, // values from 0 to 3000, with step 50ms
//       easing: 'ease-in-sine', // default easing for AOS animations
//       once: true, // whether animation should happen only once - while scrolling down
//       anchorPlacement: 'top-bottom',
//       disable: window.innerWidth < 991,
// })




$('.home_infra li.nav-item .nav-link').on('click', function() {
    $('.home_infra li.nav-item .nav-link').parent().removeClass('open');
    $(this).parent().addClass('open');
});


$(document).ready(function() {
    // Carousel
    jQuery("#carouselExampleIndicators").carousel({
        interval: 3000,
        pause: "false"
    });

    var _tripleClickTimer = 0;
    document.ondblclick = function(evt) {
        ClearSelection();
        window.clearTimeout(_tripleClickTimer);
        //handle triple click selecting whole paragraph
        document.onclick = function() {
            ClearSelection();
        };
        _tripleClickTimer = window.setTimeout(function() {
            document.onclick = null;
        }, 1000);
    };

    function ClearSelection() {
        if (window.getSelection)
            window.getSelection().removeAllRanges();
        else if (document.selection)
            document.selection.empty();
    }
    // swipe start
    jQuery(".carousel").swipe({
        swipe: function(event, direction, distance, duration, fingerCount, fingerData) {
            if (direction == 'left') $(this).carousel('next');
            if (direction == 'right') $(this).carousel('prev');
        },
        allowPageScroll: "vertical"
    });

    // swipe end
});
//--hemburgure-js-start--//
$(document).ready(function() {
    $(".slide-toggle").click(function() {
        if (!($('body').hasClass('sidebar-open'))) {
            $(".side-menu, .slide-toggle").addClass("open-slide");
            $(".close-icon").removeClass("open-slide");
            setTimeout(() => {
                $('body').addClass('sidebar-open')
            }, 200)
        }
    });
    $(".close-icon").click(function() {
        $(".side-menu").removeClass("open-slide");
    });
    $(".opacity-bg").click(function() {
        $(".side-menu, .slide-toggle").removeClass("open-slide");
    });
});

$(document).on("click", '.sidebar-open', function(a) {
    if ($(a.target).closest('.close_btn') ? .length || !($(a.target).closest(".side-menu").length)) {
        console.log('outside side-menu')
        $(".side-menu, .slide-toggle").removeClass("open-slide");
        $('body').removeClass('sidebar-open')
    }
});


//--hemburgure-js-end--//

$('.megamenu-item').hover(

    function() {
        if ($(this).hasClass('active')) {
            return;
        }
        $('.megamenu-item').removeClass('active');
        $(this).addClass('active');
        let target = $(this).data('target');
        $('.mega-submenu').removeClass('show')
        if (!target) return;
        $(target).addClass('show');
    }
);

// document.querySelectorAll('#data-table td').forEach(cell => {
//   cell.textContent = cell.textContent
//     .replace(/\b\w/g, char => char.toUpperCase()); 
// });


$('.side-menu').on('mouseleave', function() {
    $(this).find('.megamenu-item').removeClass('active')
    $(this).find('.megamenu-item:first').addClass('active');
    $(this).find('.mega-submenu').removeClass('show')
    let target = $(this).find('.megamenu-item:first').data('target');
    $(target).addClass('show')
})
//--mega-menu-js-end--//
// $(".has-megamenu").hover(function(){
//   $("header").addClass("mega_hover");
// },function(){
//   $("header").removeClass("mega_hover");
// });
//header-hover-mega-menu--end///

var owl = $('.homeplace_slider');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            nav: true,
        },
        600: {
            items: 1,
        },
        1000: {
            items: 1
        }
    }
});
/*---placement-slider-js--end--*/

var owl = $('.buildf_slider');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1.5,
            margin: 27,
        },
        767: {
            items: 2.5,
            margin: 27,
        },
        991: {
            items: 1.5,
            margin: 30,
        },
        1000: {
            items: 1.5,
            margin: 35,
        },
        1200: {
            items: 2.5,
            margin: 42,
        }
    }
});
/*---Build future-slider-js--end--*/
var owl = $('.rank_slider');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        1000: {
            items: 1,
        },
        1200: {
            items: 1,
        }
    }
});
/*----Patent Slider---*/
var owl = $('.patent_slider');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            nav: true,
        },
        600: {
            items: 1,
        },
        1000: {
            items: 1
        }
    }
});
/*----Patent Slider---*/
var owl = $('.club_slider');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            nav: true,
        },
        600: {
            items: 1,
        },
        1000: {
            items: 1
        }
    }
});
/*---Build future-slider-js--end--*/

// var owl = $('.goglobal_slider');
// owl.owlCarousel({
//     items:1,
//     loop:false,
//     margin:0,
//     dots:false,
//     nav:false,
//     autoplay:true,
//     smartSpeed: 1000,
//     autoplayTimeout:5000,
//     // slideTransition: 'linear',
//     autoplayHoverPause:false,
//     responsive:{
//         0:{
//             items:1,
//         },
//         500:{
//           items:2,
//       },
//         1000:{
//             items:3,
//         },
//         1200:{
//             items:4,
//             margin:20,
//         }
//     }
//   });
/*---goglobal-slider-js--end--*/

$(".with-caption").rbox({
    'type': 'image',
    'bgcustom': 'rgba(0, 0, 0, 0.5)'
});
$(".gal").rbox({
    'type': 'image',
});
$(".rbox-html").rbox({
    'type': 'html',
});
$(".rbox-ajax").rbox({
    'type': 'ajax',
});
$(".rbox-inline").rbox({
    'type': 'inline',
});
$(".rbox-video-autoplay").rbox({
    'type': 'video',
});
$(".rbox-iframe").rbox({
    'type': 'iframe',
});

/*---light-box-js--end--*/



// Mobile Bottom Sticky
$(function() {
    $('section.mobile-bottom-menu .togglee').click(function() {
        $(this).parent().siblings().children().removeClass('active');
        $(this).addClass('active');
    });
});
$(document).ready(function() {
    $(".m_admissions").on("click", function() {
        $(".mob_admissions").toggleClass("show");
        $(".mob_courses").removeClass("show1");
        $(".mob_menu").removeClass("show2");
        $(".mob_contact").removeClass("show3");
        $(".mob_search").removeClass("show4");
    });
});
$(document).ready(function() {
    $(".m-courses").on("click", function() {
        $(".mob_courses").toggleClass("show1");
        $(".mob_admissions").removeClass("show");
        $(".mob_menu").removeClass("show2");
        $(".mob_contact").removeClass("show3");
        $(".mob_search").removeClass("show4");
    });
});
$(document).ready(function() {
    $(".m-menu").on("click", function() {
        $(".mob_menu").toggleClass("show2");
        $(".mob_admissions").removeClass("show");
        $(".mob_courses").removeClass("show1");
        $(".mob_contact").removeClass("show3");
        $(".mob_search").removeClass("show4");
    });
});
$(document).ready(function() {
    $(".m-contact").on("click", function() {
        $(".mob_contact").toggleClass("show3");
        $(".mob_admissions").removeClass("show");
        $(".mob_courses").removeClass("show1");
        $(".mob_menu").removeClass("show2");
        $(".mob_search").removeClass("show4");
    });
});
$(document).ready(function() {
    $(".m-search").on("click", function() {
        $(".mob_search").toggleClass("show4");
        $(".mob_admissions").removeClass("show");
        $(".mob_courses").removeClass("show1");
        $(".mob_menu").removeClass("show2");
        $(".mob_contact").removeClass("show3");
    });
});
///mobile-menu-js-end---///
var menu01 = new MobileMenu;
menu01.init();

function MobileMenu() {
    var $mobileNav = $('.main-links');
    var $dd = $('.m-drop > a');
    this.init = function() {
        var mobileNavOriginalHeight = $mobileNav.height();
        var mobileNavHeight = $mobileNav.height();
        $('.m-drop > a').addClass('dd-show');
        $('.m-drop > a').each(function() {
            var theHeight = $(this).next().height();
            $(this).next().attr('data-height', theHeight);
        });

        $('.m-drop > a').removeClass('dd-show');

        $dd.click(function() {
            if ($(this).hasClass('dd-show')) {
                mobileNavHeight = $mobileNav.outerHeight();
                $mobileNav.css('height', (mobileNavHeight - $(this).next().data('height')));
                $(this).next().removeAttr('style');
                $(this).removeClass('dd-show');
            } else {
                $dd.next().removeAttr('style');
                $dd.removeClass('dd-show');
                $mobileNav.css('height', (mobileNavOriginalHeight + $(this).next().data('height')));
                $(this).next().css('height', $(this).next().data('height'))
                $(this).addClass('dd-show');
            }
        })
    }
}

//select js--start///
// $(document).ready(function() {
//   $('select').niceSelect();
// });

//-----remove-extra div-on mobile------//
// if ($(window).width() < 992) {
//   $('.collapse.navbar-collapse.d-lg-block, .desktop_banner.carousel, .learn_work.d-lg-block.d-none, .product_list, .pathways_prodigies, .early_deskbg.d-lg-block.d-none, .newsfeed.d-lg-block.d-none, .getin_touch, footer.desktop_footer.d-lg-block.d-none').remove();
// }



/*---Notifications-slider-js--starts--*/

var owl = $('.notification_slider');
owl.owlCarousel({
    items: 1,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 2,
        },
        1000: {
            items: 3,
        },
        1200: {
            items: 3,
            margin: 20,
        }
    }
});
/*---Notifications-slider-js--ends--*/





/*---Notifications-slider-js--starts--*/

var owl = $('.certi_slider');
owl.owlCarousel({
    items: 1,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 2,
        },
        1000: {
            items: 3,
        },
        1200: {
            items: 4,
            margin: 20,
        }
    }
});
/*---Notifications-slider-js--ends--*/



/*---Notifications-slider-js--starts--*/

var owl = $('.testimonoal-list-grpp');
owl.owlCarousel({
    items: 1,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 1,
        },
        1000: {
            items: 1,
        },
        1200: {
            items: 1,
        }
    }
});
/*---Notifications-slider-js--ends--*/



/*---research-slider-js--starts--*/

var owl = $('.niet-research-slide');
owl.owlCarousel({
    items: 3,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 1,
        },
        1000: {
            items: 2,
        },
        1200: {
            items: 3,
        }
    }
});
/*---Notifications-slider-js--ends--*/

/*---metavers-slider-js--starts--*/

var owl = $('.metavers-slide');
owl.owlCarousel({
    items: 3,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 1,
        },
        1000: {
            items: 2,
        },
        1200: {
            items: 3,
        }
    }
});
/*---metavers-slider-js--ends--*/



/*---Teaching-slider-js--starts--*/

var owl = $('.teaching-slide');
owl.owlCarousel({
    items: 4,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            margin: 25,
        },
        600: {
            items: 2,
            margin: 27,
        },
        767: {
            items: 3,
            margin: 27,
        },
        1000: {
            items: 3,
            margin: 27,
        },
        1200: {
            items: 4,
            margin: 27,
        }
    }
});
/*---Notifications-slider-js--ends--*/



/*---Teaching-slider-js--starts--*/

var owl = $('.teaching-slide-faculty-cr');
owl.owlCarousel({
    items: 3,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 1,
        },
        600: {
            items: 2,
        },
        1000: {
            items: 3,
        },
        1200: {
            items: 3,
        }
    }
});
/*---Notifications-slider-js--ends--*/





/*---Experience in NIET-js--starts--*/

var owl = $('.noti-mobile');
owl.owlCarousel({
    items: 3,
    loop: true,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1.5,
            margin: 22,
        },
        991: {
            items: 2.5,
            margin: 22,
        },
        1000: {
            items: 3,
        },
        1200: {
            items: 3,
        }
    }
});





/*---Notifications-slider-js--starts--*/

var owl = $('.whyus-slide');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    arrow: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        420: {
            items: 2,
        },
        500: {
            items: 2,
        },
        768: {
            items: 2,
        }
    }
});
/*---Notifications-slider-js--ends--*/


// for header sub menu

$(".hamberger .side-menu .top-menu > li > a").hover(function() {
    $("ul.active").removeClass("active");
    $(this).addClass("active");
    $(this).siblings().addClass("active");
});




// remove all .active classes when clicked anywhere
// hide = true;
// $('menu_mobile').on("click", function () {
//     if (hide) $('.menu_item a').removeClass('active');
//     hide = true;
// });

// // add and remove .active
// $('menu_mobile').on('click', '.menu_item a', function () {

//     var self = $(this);

//     if (self.hasClass('active')) {
//         $('.menu_item a').removeClass('active');
//         return false;
//     }

//     $('.menu_item a').removeClass('active');

//     self.toggleClass('active');
//     hide = false;
// });



$('.menu_mobile li a').click(function(e) {
    var same = $(this).hasClass('active');
    var siblings = $(this).parent('.menu_item').parent().children();
    siblings.find('a.active + .sub_menu').slideUp();
    siblings.find('a').removeClass('active');

    if ($(this).next().hasClass('sub_menu') && !same) {
        e.preventDefault();
        $(this).addClass('active');
        $(this).next('.sub_menu').slideDown();
    } else {
        $(this).removeClass('active');
        $(this).next('.sub_menu').slideUp();
    }
});




/*---Experience in NIET-js--starts--*/

var owl = $('.mobile-logo-slide');
owl.owlCarousel({
    items: 3,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
        },
        500: {
            items: 2,
        },
        767: {
            items: 2,
        }
    }
});
/*---Notifications-slider-js--ends--*/




/*---Experience in NIET-js--starts--*/

var owl = $('.mobile-niet-gl-program');
owl.owlCarousel({
    items: 2,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            margin: 22,
        },
        600: {
            items: 1,
        },
        767: {
            items: 2,
        }
    }
});




/*---Notifications-slider-js--ends--*/

/*---UI14041994-22-01-2024-js--start--*/
AOS.init({

    disable: window.innerWidth < 992,
})

window.addEventListener('load', function() {
    AOS.init();
});
//--aos-animation-End-//

// Hide header on scroll down--start--//
var didScroll;
var lastScrollTop = 0;
var deta = 5;
var navbarHeight = $("header").outerHeight();

$(window).scroll(function(event) {
    didScroll = true;
});

setInterval(function() {
    if (didScroll) {
        hasScrolled();
        didScroll = false;
    }
}, 250);


function hasScrolled() {
    var st = $(this).scrollTop();

    // Make scroll more than deta
    if (Math.abs(lastScrollTop - st) <= deta) return;

    // If scrolled down and past the navbar, add class .nav-up.
    if (st > lastScrollTop && st > navbarHeight) {
        // Scroll Down
        $("body").removeClass("header-down").addClass("header-sticky");
        // $("header").removeClass("sticky");

    } else {
        // Scroll Up
        if (st + $(window).height() < $(document).height()) {
            $("body").removeClass("header-sticky").addClass("header-down");
            $("header").addClass("sticky");
            if (st <= 10) {
                $("header").removeClass("sticky");
            }
        }
    }

    lastScrollTop = st;
}

/*---UI14041994-22-01-2024-js--start--*/


// $(function(){
//   $('.has-submenu').hover(
//     function(){
//       $(this).closest('.has-submenu').siblings('.has-submenu').removeClass('hoveron')
//       $(this).addClass('hoveron');
//       $(this).children('.submenu').fadeIn(300)
//     },
//     function(){
//       $(this).removeClass('hoveron')
//       $(this).children('.submenu').fadeOut(300)
//     }
//   );
//   $('.product-mega').on('mouseleave', function(){
//     $('.product-mega').find('.default-active').addClass('hoveron')
//     $('.product-mega').find('.default-active').children('.submenu').fadeIn(300)
//   })
// })



// $(function(){
//   $('.has-submenu').hover(
//     function(){
//       $(this).closest('.has-submenu').siblings('.has-submenu').removeClass('hoveron')
//       $(this).addClass('hoveron');
//       $(this).children('.submenu').fadeIn(300)
//     },
//     function(){
//       $(this).removeClass('hoveron')
//       $(this).children('.submenu').fadeOut(300)
//     }
//   );
//   $('.product-mega').on('mouseleave', function(){
//     $('.product-mega').find('.default-active').addClass('hoveron')
//     $('.product-mega').find('.default-active').children('.submenu').fadeIn(300)
//   })
// })


$(window).scroll(function() {
    // Get the scroll position and document height
    var scrollBottom = $(document).height() - $(window).scrollTop() - $(window).height();

    // Check if the scroll position is within 100px of the bottom
    if (scrollBottom <= 100) {
        // Add classes if close to the bottom of the page
        $('header').addClass('fixed-header');
        $('header .home_Header ').addClass('visible-title');
    } else {
        // Remove classes if not close to the bottom
        $('header').removeClass('fixed-header');
        $('header .home_Header').removeClass('visible-title');
    }
});



$(function() {
    $('.has-submenu').click(function(e) {
        e.stopPropagation();
        $(this).closest('.has-submenu').siblings('.has-submenu').removeClass('hoveron').children('.submenu').fadeOut(300);
        if ($(this).hasClass('hoveron')) {
            $(this).removeClass('hoveron');
            $(this).children('.submenu').fadeOut(300);
        } else {
            $(this).addClass('hoveron');
            $(this).children('.submenu').fadeIn(300);
        }
    });

    $('.submenu').click(function(e) {
        e.stopPropagation();
    });

    $('.product-mega').on('mouseleave', function() {
        $('.product-mega').find('.default-active').addClass('hoveron');
        $('.product-mega').find('.default-active').children('.submenu').fadeIn(300);
    });
});



/*---Experience in NIET-js--starts--*/

var owl = $('.notification-grp-item');
owl.owlCarousel({
    items: 3,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1.5,
        },
        600: {
            items: 1.5,
            margin: 15,
        },
        767: {
            items: 2.4,
        },
        991: {
            items: 3,
            margin: 42,
        }
    }
});

var owl = $('.placement_records');
owl.owlCarousel({
    items: 3,
    loop: true,
    margin: 0,
    dots: false,
    navText: ["<img src='" + ENDPOINT + "/assets/frontend/images/prev-arrow.svg'>", "<img src='" + ENDPOINT + "/assets/frontend/images/right-arrow-btn.svg'>"],
    nav: true,
    autoplay: true,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1,
            margin: 15,
        },
        600: {
            items: 2,
            margin: 15,
        },
        767: {
            items: 2,
            margin: 15,
        },
        991: {
            items: 3,
            margin: 40,
        }
    }
});






$('.know-more-btn').click(function() {
    if (location.hash == "#Who-We-Are") {
        $('html, body').animate({
            scrollTop: $(".map-section").offset().top
        }, 1000);
    }
});







/*---Notifications-slider-js--ends--*/



/*---Notifications-slider-js--starts--*/

var owl = $('.hightlits');
owl.owlCarousel({
    items: 1,
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: false,
    smartSpeed: 1000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 1.5,
        },
        500: {
            items: 1.5,
        },
        1000: {
            items: 1.5,
        },
        1200: {
            items: 1.5,
        },
        1366: {
            items: 2.3,
            margin: 20,
        }
    }
});



var owl = $('.req_logos');
owl.owlCarousel({
    items: 3,
    loop: false,
    margin: 0,
    dots: false,
    nav: true,
    autoplay: true,
    smartSpeed: 2000,
    autoplayTimeout: 5000,
    // slideTransition: 'linear',
    autoplayHoverPause: false,
    responsive: {
        0: {
            items: 3,
        },
        500: {
            items: 3,
        },
        767: {
            items: 3,
        }
    }
});

/*---Notifications-slider-js--ends--*/



// load more js starts here

$(document).ready(function() {
    $(".moreBox").slice(0, 10).show();
    $("#loadMore").on("click", function(e) {
        e.preventDefault();
        if ($(this).hasClass('noContent')) {
            console.log('no content')
            $(".moreBox").slideUp(),
                $(".moreBox").slice(0, 10).slideDown(), $(this).removeClass('noContent');
        } else {
            $(".moreBox:hidden").slice(0, 10).slideDown();
            if ($(".moreBox:hidden").length == 0) {
                $("#loadMore").addClass("noContent");
            }
        }
    });

})


$(document).ready(function() {
    $(".moreBox-sec").slice(0, 10).show();
    $("#loadMore-sec").on("click", function(e) {
        e.preventDefault();
        if ($(this).hasClass('noContent')) {
            console.log('no content')
            $(".moreBox-sec").slideUp(),
                $(".moreBox-sec").slice(0, 10).slideDown(), $(this).removeClass('noContent');
        } else {
            $(".moreBox-sec:hidden").slice(0, 10).slideDown();
            if ($(".moreBox-sec:hidden").length == 0) {
                $("#loadMore-sec").addClass("noContent");
            }
        }
    });

})

// $(document).ready(function(){
//   $(".moreBox-sec").slice(0, 10).show();
//   $("#loadMore-sec").on("click", function(e){
//     e.preventDefault();
//     $(".moreBox-sec:hidden").slice(0, 10).slideDown();
//     if($(".moreBox-sec:hidden").length == 0) {
//       $("#loadMore-sec").text("No Content").addClass("noContent");
//     }
//   });

// })



// $(document).ready(function(){
//   $(".iot-contnt").slice(0, 6).show();
//   $("#load-iot-contnt").on("click", function(e){
//     e.preventDefault();
//     $(".iot-contnt:hidden").slice(0, 3).slideDown();
//     if($(".iot-contnt:hidden").length == 0) {
//       $("#load-iot-contnt").text("No Content").addClass("noContent");
//     }
//   });

// })


$(document).ready(function() {
    $(".iot-contnt").slice(0, 6).show();
    $("#load-iot-contnt").on("click", function(e) {
        e.preventDefault();
        if ($(this).hasClass('noContent')) {
            console.log('no content')
            $(".iot-contnt").slideUp(),
                $(".iot-contnt").slice(0, 10).slideDown(), $(this).removeClass('noContent');
        } else {
            $(".iot-contnt:hidden").slice(0, 3).slideDown();
            if ($(".iot-contnt:hidden").length == 0) {
                $("#load-iot-contnt").addClass("noContent");
            }
        }
    });

})



// load more js ends here