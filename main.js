
// **IMPORTANT: Separate SEO data for each main path**
if (typeof seoData === 'undefined') {
    const seoData = {
        '/': {
            title: `Kolkata Fatafat FF Result Today ${window.seoDateShort} FREE TIPS Super Fast কলকাতা ফটাফট`,
            description: `⭐ DADA ❤️ OFFICIAL WEBSITE ❤️⭐ Get Today’s Latest Bazi Tips & Live KOLKATA FF Result Updates for ${window.seoDateLong}. Check the Kolkata Fatafat Result (कोलकाता फटाफट रिजल्ट), accurate FF Predictions, updated Patti List, expert Tips, and detailed Bazi Chart all in one place.`,
            schemaId: 'faq-schema-tag',
            fetchUrl: 'index.php?is_ajax=1'
        },

        '/tips': {
            title: `Kolkata FF Tips live Today Free by DADA Fatafat Jaldi Dekho`,
            description: "Get the latest free 8 Bazi tips for Kolkata Fatafat today. Check the daily predictions and live public voting results for the best numbers.",
            schemaId: null,
            fetchUrl: 'tips/index.php?is_ajax=1'
        },

        '/kolkata-ff-lucky-number': {
            title: `Kolkata FF Lucky Number`,
            description: "Spin the Lucky Wheel to get your Kolkata FF lucky number for today. Free lucky number generator for Kolkata Fatafat.",
            schemaId: null,
            fetchUrl: 'kolkata-ff-lucky-number/index.php?is_ajax=1'
        },

        '/old-kolkata-ff-fatafat-result': {
            title: "OLD Kolkata FF Fatafat Result",
            description: "View historical and old Kolkata Fatafat results with daily and monthly charts. Analyze past Kolkata FF numbers, patterns and Bazi records for better future predictions.",
            schemaId: null,
            fetchUrl: 'old-kolkata-ff-fatafat-result/index.php?is_ajax=1'
        },

        '/kolkata-ff-patti-list-chart-complete-full': {
            title: "Kolkata FF Patti List Chart Complete Full",
            description: "View the complete Kolkata Fatafat Patti chart list. Find all three-digit Patti combinations for every single number to assist your Kolkata FF Bazi predictions.",
            schemaId: null,
            fetchUrl: 'kolkata-ff-patti-list-chart-complete-full/index.php?is_ajax=1'
        }
    };


    // Helper function to update the <head> tags
    function updateSEOTags(path, contentTitle = null, contentDescription = null) {
        let cleanPath = path.split('?')[0];

        // 1. Remove index.php from anywhere in the path
        cleanPath = cleanPath.replace(/\/index\.php$/, '').replace(/^index\.php$/, '');

        // 2. Normalize trailing slashes (except for root)
        if (cleanPath !== '/' && cleanPath.endsWith('/')) {
            cleanPath = cleanPath.slice(0, -1);
        }

        // 3. Ensure it starts with / (except if empty)
        if (cleanPath !== '' && !cleanPath.startsWith('/')) {
            cleanPath = '/' + cleanPath;
        }

        // 4. Default to root if empty
        let currentPath = cleanPath || '/';

        if (path.includes('/old-results/monthly')) {
            currentPath = '/old-results';
        }

        const seo = seoData[currentPath] || seoData['/'];

        // Update Title
        const titleText = contentTitle || seo.title;
        const titleTag = document.getElementById('page-title-tag');
        if (titleTag) {
            titleTag.textContent = titleText;
        }
        document.title = titleText;

        // Update Meta Description
        const descTag = document.querySelector('meta[name="description"]');
        if (descTag) {
            descTag.setAttribute('content', contentDescription || seo.description);
        }

        // Update Canonical URL
        let canonicalUrl = window.location.protocol + "//" + window.location.host;
        if (currentPath !== '/') {
            canonicalUrl += currentPath;
        }

        const canonicalTag = document.getElementById('canonical-link');
        if (canonicalTag) {
            canonicalTag.setAttribute('href', canonicalUrl);
        }

        // Handle Schema visibility (keep Website schema always active)
        document.querySelectorAll('script[type="application/ld+json"]').forEach(schema => {
            if (schema.id && schema.id !== 'website-schema-tag') {
                schema.type = 'application/ld+json';
                if (seo.schemaId && schema.id === seo.schemaId) {
                    // active schema for this page – leave as is
                } else if (!seo.schemaId || schema.id !== seo.schemaId) {
                    // logically "disable" by changing type (search engines mainly parse correct FAQ on correct page)
                    schema.type = 'application/json';
                }
            }
        });
    }

    $(document).ready(function () {
        // Initial SEO normalization (in case of direct hit on sub-path)
        updateSEOTags(location.pathname + location.search);
    });
}
