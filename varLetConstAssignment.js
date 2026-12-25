// Global variable
/* const browserVersion = "Chrome";

function getBrowserVersion(browserName) {
    if (browserName === "Chrome") {
        var browserVersion = "Chrome Local";
        console.log("Inside if:", browserVersion);
    }

    console.log("Outside if:", browserVersion);
}

getBrowserVersion(browserVersion);
 */

//replace var with let
/* const browserVersion = "Chrome";

function getBrowserVersion(browserName) {
    if (browserName === "Chrome") {
        let browserVersion = "Chrome Local";
        console.log("Inside if:", browserVersion);
    }

    console.log("Outside if:", browserVersion);
}

getBrowserVersion(browserVersion); */

//replace var with const
const browserVersion = "Chrome";

function getBrowserVersion(browserName) {
    if (browserName === "Chrome") {
        const browserVersion = "Chrome Local";
        console.log("Inside if:", browserVersion);
    }

    console.log("Outside if:", browserVersion);
}

getBrowserVersion(browserVersion);