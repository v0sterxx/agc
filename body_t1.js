
document.write('<div id="floatads" style="width:100%;margin:auto;text-align:center;float:none;overflow:hidden;display:block;position:fixed;top:0;left:0;z-index:9999">');
document.write('<div style="text-align:center;display:block;max-width:729px;height:auto;overflow:hidden;margin:auto">');

// Script iklan utama
atOptions = {
    'key': '66e0e4e3dc880b0342686924fc4f5155',
    'format': 'iframe',
    'height': 90,
    'width': 728,
    'params': {}
};

document.write('<scr' + 'ipt type="text/javascript" src="https://bicea.org/22/66e0e4e3dc880b0342686924fc4f5155"></scr' + 'ipt>');


// Batas Iklan
document.write('</div>');
document.write('</div>');



// Popunder Ads
{
    const shownKey = "popunder_shown";
    const visitKey = "popunder_first_visit";
    const delay = 30000;

    if (!localStorage.getItem(shownKey)) {

        if (!localStorage.getItem(visitKey)) {
            localStorage.setItem(visitKey, Date.now());
        }

        const handleClick = (event) => {
            if (!event.isTrusted) return;

            if (localStorage.getItem(shownKey)) return;

            const elapsed = Date.now() - Number(
                localStorage.getItem(visitKey)
            );

            if (elapsed < delay) return;

            localStorage.setItem(shownKey, "1");

            document.removeEventListener("click", handleClick, true);

            const script = document.createElement("script");
            script.setAttribute("data-cfasync", "false");
            script.src = "https://afders.org/1/170c32557d98f2ca7ba333f1276aaabe";
            document.head.appendChild(script);
        };

        document.addEventListener("click", handleClick, true);
    }
}
