import { context, reddit } from '@devvit/web/server';
import { generatePuzzle, todayUtc } from '../../shared/puzzle';

/** Create the Interactive Post running today's Daily Detour puzzle. */
export async function createGamePost() {
  const subredditName = context.subredditName;
  if (!subredditName) return null;
  const date = todayUtc();
  // Short title on purpose: the post modal header truncates long titles
  // ("Can you beat p…", playtest 3 Des). Par comes from the same
  // deterministic generator the client uses.
  const par = generatePuzzle(date).par;
  const post = await reddit.submitCustomPost({
    subredditName,
    title: `Daily Detour — ${date} 🚗 Par ${par}`,
    entry: 'default',
    postData: { date, game: 'daily-detour' },
  });
  return post;
}
