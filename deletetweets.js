// === Delete ALL Tweets & Reposts (Safe Infinite Wipe 2025) ====

async function deleteAllTweets() {
    let deleted = 0;

    while (true) {
        let moreButtons = document.querySelectorAll('button[aria-label="More"]');

        if (moreButtons.length === 0) {
            // Try scrolling to load more tweets
            window.scrollBy(0, 3000);
            await new Promise(r => setTimeout(r, 2000));
            moreButtons = document.querySelectorAll('button[aria-label="More"]');

            if (moreButtons.length === 0) {
                console.log(`✅ Finished! All visible tweets deleted. Total: ${deleted}`);
                break;
            }
        }

        for (let btn of moreButtons) {
            btn.scrollIntoView();
            btn.click();
            await new Promise(r => setTimeout(r, 600));

            // Find Delete option in menu
            let deleteBtn = Array.from(document.querySelectorAll('div[role="menuitem"] span'))
                .find(el => el.textContent.trim().startsWith("Delete"));

            if (deleteBtn) {
                deleteBtn.click();
                await new Promise(r => setTimeout(r, 800));

                // Find confirmation modal
                let confirmBtn;
                for (let i = 0; i < 15; i++) {
                    confirmBtn = document.querySelector(
                        'div[data-testid="confirmationSheetConfirm"], button[data-testid="confirmationSheetConfirm"], div[role="button"][data-testid*="confirm"]'
                    );

                    if (!confirmBtn) {
                        confirmBtn = Array.from(document.querySelectorAll('div[role="button"], span'))
                            .find(el => el.textContent.trim() === "Delete");
                    }

                    if (confirmBtn) break;
                    await new Promise(r => setTimeout(r, 300));
                }

                if (confirmBtn) {
                    confirmBtn.click();
                    deleted++;
                    console.log(`🗑️ Deleted post #${deleted}`);
                    await new Promise(r => setTimeout(r, 1500)); // safe delay
                } else {
                    console.log("⚠️ Couldn't find confirm button, skipping...");
                }
            } else {
                document.body.click();
                await new Promise(r => setTimeout(r, 400));
            }
        }

        // Scroll down to load more tweets
        window.scrollBy(0, 3000);
        await new Promise(r => setTimeout(r, 2000));
    }
}

// Run it: deletes everything until nothing left
deleteAllTweets();


