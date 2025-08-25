// === Unlike All Likes (Human-like, 2025) ===

    async function unlikeAll(limit = 50) {
        let unliked = 0;

        while (unliked < limit) {
            // Step 1: find liked heart buttons
            let likeBtns = document.querySelectorAll('button[data-testid="unlike"]');

            if (likeBtns.length === 0) {
                console.log("⚠️ No likes found. Scroll down and run again.");
                break;
            }

            for (let btn of likeBtns) {
                btn.scrollIntoView({ behavior: "smooth", block: "center" });
                btn.click(); // unlike it
                unliked++;
                console.log(`💔 Unliked #${unliked}`);
                await new Promise(r => setTimeout(r, 1200));

                if (unliked >= limit) break;
            }

            // Step 2: scroll to load more likes
            window.scrollBy(0, 2000);
            await new Promise(r => setTimeout(r, 2000));
        }

        console.log(`✅ Finished! Unliked ${unliked} tweets.`);
    }

// Run it: unlikes up to 1000 tweets per run
unlikeAll(1000);




