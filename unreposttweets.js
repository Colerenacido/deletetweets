// === Undo All Reposts (Human-like, 2025) ===

    async function undoAllReposts(limit = 50) {
        let undone = 0;

        while (undone < limit) {
            // Step 1: find repost (retweet) buttons
            let repostBtns = document.querySelectorAll('button[data-testid="unretweet"]');

            if (repostBtns.length === 0) {
                console.log("⚠️ No reposts found. Scroll down and run again.");
                break;
            }

            for (let btn of repostBtns) {
                btn.scrollIntoView({ behavior: "smooth", block: "center" });
                btn.click(); // open the repost menu
                await new Promise(r => setTimeout(r, 600));

                // Step 2: find the "Undo repost" option in the dropdown
                let undoBtn = Array.from(document.querySelectorAll('div[role="menuitem"] span'))
                    .find(el => el.textContent.trim().toLowerCase() === "undo repost");

                if (undoBtn) {
                    undoBtn.click();
                    undone++;
                    console.log(`↩️ Undid repost #${undone}`);
                    await new Promise(r => setTimeout(r, 1500));
                } else {
                    // Close menu if nothing found
                    document.body.click();
                    await new Promise(r => setTimeout(r, 400));
                }

                if (undone >= limit) break;
            }

            // Step 3: scroll to load more
            window.scrollBy(0, 2000);
            await new Promise(r => setTimeout(r, 2000));
        }

        console.log(`✅ Finished! Undid ${undone} reposts.`);
    }

// Run it: undoes up to 1000 reposts per run
undoAllReposts(1000);

