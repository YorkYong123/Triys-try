var $ = jQuery.noConflict();

$(document).ready(function($) {
    "use strict";

    //Preloader
    $(window).load(function() {
        $('.preloader').fadeOut('slow', function() {
            $(this).remove();
        });
        // Initialize intro section on page load
        handleIntroSectionScroll();
    });

    // Search
    $('.fa-search').on('click', function() {
        $('.field-toggle').slideToggle(200);
    });

    //Scroll Menu
    function menuToggle() {
        var windowWidth = $(window).width();

        if (windowWidth > 767) {
            $(window).on('scroll', function() {
                if ($(window).scrollTop() > 405) {
                    $('.navbar').addClass('navbar-fixed-top animated fadeIn');
                    $('.navbar').removeClass('main-nav');
                } else {
                    $('.navbar').removeClass('navbar-fixed-top');
                    $('.navbar').addClass('main-nav');
                }
            });
        } else {

            $('.navbar').addClass('main-nav');

        };
        // Removed top-bar scroll behavior since content was removed
        /*
        if (windowWidth > 767) {
            $(window).on('scroll', function() {
                if ($(window).scrollTop() > 405) {
                    $('.top-bar').addClass('top-bar-hide');
                } else {
                    $('.top-bar').removeClass('top-bar-hide');
                }
            });
        } else {
            $('.top-bar').addClass(this);
        };
        */

        if (windowWidth > 767) {
            $(window).on('scroll', function() {
                if ($(window).scrollTop() > 405) {
                    $('.navbar-brand').addClass('change-logo');
                } else {
                    $('.navbar-brand').removeClass('change-logo');
                }
            });
        } else {
            $('.navbar-brand').addClass(this);
        }

    }

    menuToggle();

    // Navigation Scroll	

    $(window).scroll(function(event) {
        Scroll();
    });

    $('.navbar-collapse ul li a').click(function() {
        $('html, body').animate({
            scrollTop: $(this.hash).offset().top - 79
        }, 1000);
        return false;
    });

    // User define function
    function Scroll() {
        var contentTop = [];
        var contentBottom = [];
        var winTop = $(window).scrollTop();
        var rangeTop = 200;
        var rangeBottom = 500;
        $('.navbar-collapse').find('.scroll a').each(function() {
            contentTop.push($($(this).attr('href')).offset().top);
            contentBottom.push($($(this).attr('href')).offset().top + $($(this).attr('href')).height());
        })
        $.each(contentTop, function(i) {
            if (winTop > contentTop[i] - rangeTop) {
                $('.navbar-collapse li.scroll')
                    .removeClass('active')
                    .eq(i).addClass('active');
            }
        })

    };

    //Parallax Scrolling
    $(window).bind('load', function() {
        parallaxInit();
    });

    function parallaxInit() {
        $("#promo-two").parallax("50%", 0.3);
        $("#fun-fact").parallax("50%", 0.3);
        $("#news-letter").parallax("50%", 0.3);
        $("#twitter").parallax("50%", 0.3);
    }
    parallaxInit();


    /**** Progress Bar ****/

    $('.skill').appear();
    $('.skill').on('appear', loadCharts);

    function loadCharts() {
        $('#circle-one').easyPieChart({
            barColor: '#d9232d',
            trackColor: '#8f232d',
            rotate: '0',
            lineCap: 'butt',
            scaleLength: '0',
            lineWidth: 32,
            size: 185
        });

        $('#circle-two').easyPieChart({
            barColor: '#d9232d',
            trackColor: '#8f232d',
            rotate: '0',
            lineCap: 'butt',
            scaleLength: '0',
            lineWidth: 32,
            size: 185
        });

        $('#circle-three').easyPieChart({
            barColor: '#d9232d',
            trackColor: '#8f232d',
            rotate: '0',
            lineCap: 'butt',
            scaleLength: '0',
            lineWidth: 32,
            size: 185
        });

        $('#circle-four').easyPieChart({
            barColor: '#d9232d',
            trackColor: '#8f232d',
            rotate: '0',
            lineCap: 'butt',
            scaleLength: '0',
            lineWidth: 32,
            size: 185
        });
    }


    //Pretty Photo
    $("a[data-gallery^='prettyPhoto']").prettyPhoto({
        social_tools: false
    });

    //Isotope
    var winDow = $(window);
    // Needed variables
    var $container = $('.portfolio-items');
    var $filter = $('.filter');

    try {
        $container.imagesLoaded(function() {
            $container.show();
            $container.isotope({
                filter: '*',
                layoutMode: 'masonry',
                animationOptions: {
                    duration: 750,
                    easing: 'linear'
                }
            });
        });
    } catch (err) {}

    winDow.bind('resize', function() {
        var selector = $filter.find('a.active').attr('data-filter');

        try {
            $container.isotope({
                filter: selector,
                animationOptions: {
                    duration: 750,
                    easing: 'linear',
                    queue: false,
                }
            });
        } catch (err) {}
        return false;
    });

    // Isotope Filter 
    $filter.find('a').click(function() {
        var selector = $(this).attr('data-filter');

        try {
            $container.isotope({
                filter: selector,
                animationOptions: {
                    duration: 750,
                    easing: 'linear',
                    queue: false,
                }
            });
        } catch (err) {

        }
        return false;
    });


    var filterItemA = $('.filter a');

    filterItemA.on('click', function() {
        var $this = $(this);
        if (!$this.hasClass('active')) {
            filterItemA.removeClass('active');
            $this.addClass('active');
        }
    });

    // Timer
    $('#fun-fact').bind('inview', function(event, visible, visiblePartX, visiblePartY) {
        if (visible) {
            $(this).find('.timer').each(function() {
                var $this = $(this);
                $({
                    Counter: 0
                }).animate({
                    Counter: $this.text()
                }, {
                    duration: 2000,
                    easing: 'swing',
                    step: function() {
                        $this.text(Math.ceil(this.Counter));
                    }
                });
            });
            $(this).unbind('inview');
        }
    });

    //Initiat WOW JS
    new WOW().init();

    //smoothScroll
    smoothScroll.init();

    // Progressive Text Reveal Animation on Scroll
    function handleScrollReveal() {
        var $section = $('#welcome-section');
        if ($section.length === 0) return;
        
        var $textLines = $section.find('.text-line');
        if ($textLines.length === 0) return;
        
        var sectionTop = $section.offset().top;
        var sectionHeight = $section.outerHeight();
        var windowHeight = $(window).height();
        var scrollTop = $(window).scrollTop();
        
        // Calculate when section enters viewport
        var sectionBottom = sectionTop + sectionHeight;
        var viewportBottom = scrollTop + windowHeight;
        var viewportTop = scrollTop;
        
        // Check if section is in viewport
        if (viewportBottom > sectionTop && viewportTop < sectionBottom) {
            // Calculate scroll progress through the section
            // Adjust for mobile vs desktop
            var isMobile = $(window).width() <= 767;
            var startOffset = isMobile ? 0.9 : 0.8;
            var endOffset = isMobile ? 0.3 : 0.5;
            
            var sectionScrollStart = sectionTop - windowHeight * startOffset;
            var sectionScrollEnd = sectionTop + sectionHeight * endOffset;
            var scrollRange = sectionScrollEnd - sectionScrollStart;
            var currentScroll = scrollTop - sectionScrollStart;
            var scrollProgress = Math.max(0, Math.min(1, currentScroll / scrollRange));
            
            // Calculate how many lines should be revealed based on scroll progress
            var totalLines = $textLines.length;
            var linesToReveal = Math.floor(scrollProgress * totalLines);
            
            // Reveal lines progressively with slight delay for stagger effect
            $textLines.each(function(index) {
                var $line = $(this);
                if (index <= linesToReveal) {
                    // Add slight stagger delay
                    setTimeout(function() {
                        $line.addClass('revealed');
                    }, index * 30);
                } else {
                    $line.removeClass('revealed');
                }
            });
        } else if (viewportTop > sectionBottom) {
            // Section is above viewport - reveal all
            $textLines.addClass('revealed');
        } else {
            // Section is below viewport - hide all
            $textLines.removeClass('revealed');
        }
    }
    
    // Throttle scroll events for better performance
    var scrollTimeout;
    function throttledScrollReveal() {
        if (scrollTimeout) {
            return;
        }
        scrollTimeout = setTimeout(function() {
            handleScrollReveal();
            scrollTimeout = null;
        }, 16); // ~60fps
    }
    
    // Handle scroll events
    $(window).on('scroll', throttledScrollReveal);
    
    // Handle resize events
    $(window).on('resize', function() {
        setTimeout(handleScrollReveal, 100);
    });
    
    // Initial check on page load
    setTimeout(handleScrollReveal, 100);


    // Google Map Customization
    (function() {

        var map;

        map = new GMaps({
            el: '#gmap',
            lat: 3.0224799,
            lng: 101.615653,
            scrollwheel: false,
            zoom: 16,
            zoomControl: true,
            panControl: false,
            streetViewControl: false,
            mapTypeControl: false,
            overviewMapControl: false,
            clickable: false
        });

        var image = '';
        map.addMarker({
            lat: 3.0224799,
            lng: 101.615653,
            icon: image,
            animation: google.maps.Animation.DROP,
            verticalAlign: 'bottom',
            horizontalAlign: 'center',
            backgroundColor: '#d3cfcf',
        });


        var styles = [

            {
                "featureType": "road",
                "stylers": [{
                    "color": "#ffffff"
                }]
            }, {
                "featureType": "water",
                "stylers": [{
                    "color": "#99b3cc"
                }]
            }, {
                "featureType": "landscape",
                "stylers": [{
                    "color": "#f2efe9"
                }]
            }, {
                "elementType": "labels.text.fill",
                "stylers": [{
                    "color": "#d3cfcf"
                }]
            }, {
                "featureType": "poi",
                "stylers": [{
                    "color": "#ded2ac"
                }]
            }, {
                "elementType": "labels.text",
                "stylers": [{
                        "saturation": 1
                    },
                    {
                        "weight": 0.1
                    },
                    {
                        "color": "#000000"
                    }
                ]
            }

        ];

        map.addStyle({
            styledMapName: "Styled Map",
            styles: styles,
            mapTypeId: "map_style"
        });

        map.setStyle("map_style");
    }());

});