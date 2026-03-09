// Helper to show success message
const showSuccess = (id) => {
    const el = document.getElementById(id);
    el.style.display = 'block';
    setTimeout(() => { el.style.display = 'none'; }, 2000);
};

// --- Copy Payload Logic (RESTORED WORKING VERSION) ---
document.getElementById('copy-payload').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    const [{ result: payload }] = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: () => {
            // Strategy 1: Look for hidden input fields
            const getVal = (name) => document.querySelector(`input[name="${name}"], input[id="${name}"]`)?.value;

            // Strategy 2: Search the raw HTML for patterns
            const findInHtml = (pattern) => {
                const match = document.documentElement.innerHTML.match(pattern);
                return match ? match[1] : null;
            };

            const eID = getVal('EventID') || findInHtml(/EventID\s*[:=]\s*["']?(\d+)["']?/i) || "";
            const eCID = getVal('EventClientID') || findInHtml(/EventClientID\s*[:=]\s*["']?(\d+)["']?/i) || "";
            const eKey = new URLSearchParams(window.location.search).get('EventKey') || "";

            if (!eKey) return "Error: EventKey not found on this page.";

            return `EventID=${eID}&EventClientID=${eCID}&EventKey=${eKey}&ShowLogos=Yes&LogoLocation=1&OpenBoothPopupLink=ajaxcalls%2FOpenBoothPopup.asp%3F&RentedBoothPopupLink=ajaxcalls%2FExhibitorInfoPopup.asp%3F&ShowCompanyWithNegativeBalance=1&OverrideCustomBoothColorRented=0&BlockLogosBeforeLogoTaskCompletion=false&BoothLabel=Booth`;
        }
    });

    navigator.clipboard.writeText(payload);
    showSuccess('payload-success');
});

// --- Copy Cookies Logic (RESTORED WORKING VERSION) ---
document.getElementById('copy-cookies').addEventListener('click', async () => {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    const cookies = await chrome.cookies.getAll({ url: tab.url });
    const cookieString = cookies.map(c => `${c.name}=${c.value}`).join('; ');

    navigator.clipboard.writeText(cookieString);
    showSuccess('cookie-success');
});