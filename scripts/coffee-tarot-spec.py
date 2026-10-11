"""Original Coffee Tarot: 78 card briefs and readings, 1950s Pop Art Edition.

Run from any directory to rebuild the public card records and image prompt set.
The generated illustrations are authored with the built-in image generation tool.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
ROMAN = ['0','I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV','XVI','XVII','XVIII','XIX','XX','XXI']
# name, coffee subtitle, scene, upright, shadow, reflection, keywords
MAJORS = [
('The Fool','The First Sip','A cheerful young traveler in a swing coat steps out of a turquoise diner into sunrise with a large steaming cup, a bindle, red shoes, and a tiny dog. An inviting open road and star-shaped steam.',
 'A beginning can be as small as a warm cup in your hands. Trust your curiosity and take one step into a morning you have not met before.',
 'Excitement can turn into carelessness when you ignore the curb. Check what you need, then begin.',
 'What small adventure would you welcome with your next cup?', ['beginning','curiosity','possibility']),
('The Magician','The Master Barista','A charismatic barista at a chrome espresso machine raises a tamper like a wand. One cup, one stirrer, one spoon and one round coffee token rest on the counter. Steam makes an infinity loop.',
 'Your tools are already on the counter. Bring skill, attention and intention together, and turn an idea into something others can taste.',
 'Another impressive technique will not replace a clear intention. Use what you know instead of performing what you know.',
 'Which tool or skill can you put to use today?', ['skill','intention','resourcefulness']),
('The High Priestess','The Secret Blend','A calm woman behind a translucent steam curtain between a black and an ivory coffee urn, holding a closed recipe book. A crescent moon, coffee cherries and a quiet checkered floor.',
 'Some answers arrive between the words. Sit with the question long enough to hear the quiet knowledge beneath your usual explanations.',
 'A private feeling can become a hidden assumption. Listen inwardly, then check what is actually true.',
 'What do you notice when you stop filling the silence?', ['intuition','stillness','mystery']),
('The Empress','The Cream of Life','A radiant cafe owner in a floral 1950s dress sits in a lush coffee garden. Coffee cherries, flowers, a cream pitcher and a generous table of pastries surround her.',
 'Give care a place to grow. A nourishing meal, a welcoming table or an unhurried conversation can be the beginning of abundance.',
 'Giving every drop away leaves your own cup empty. Include yourself in the care you offer.',
 'What would make your day feel more nourished?', ['care','creativity','abundance']),
('The Emperor','The House Rules','A dignified diner owner in a suit sits on a red vinyl booth throne with ram-shaped armrests. An orderly chrome counter, four square floor tiles and a coffee pot held with steady authority.',
 'A good cafe needs a stable counter. Set a useful boundary, keep your promises and create a structure that helps people feel secure.',
 'Rules can become a cage when they serve control instead of care. Leave room for a human exception.',
 'Which boundary would make your daily ritual easier?', ['structure','leadership','steadiness']),
('The Hierophant','The Old Recipe','An elder coffee roaster in a bow tie teaches two apprentices at an old roasting machine. Two crossed coffee spoons at his feet, shelves of unlabeled bean jars and a treasured open recipe book.',
 'A tradition may hold knowledge worth learning. Ask who taught the recipe, understand its purpose and choose what you want to carry forward.',
 'Doing it the old way is not a complete reason. Keep the wisdom and question the habit.',
 'Which tradition still supports you, and which needs a new recipe?', ['tradition','learning','belonging']),
('The Lovers','Two Cups, One Choice','Two people share a turquoise diner booth, holding matching ivory cups. A glowing sunrise heart between them; two separate paths visible through the window, a coffee cherry plant nearby.',
 'Connection grows through choices that match your values. Offer an honest cup and notice whether you can be yourself at the same table.',
 'A sweet atmosphere can hide a difficult choice. Say what matters before agreeing just to keep the peace.',
 'What choice would honor both your heart and your values?', ['connection','values','choice']),
('The Chariot','The Morning Rush','A determined driver in a red convertible coffee delivery van moves forward between a black and an ivory horse-shaped hood ornament. Two contrasting roads converge into one clear route.',
 'Choose a direction and hold the wheel. Bring your competing impulses into one purposeful movement, one delivery at a time.',
 'Speed without direction scatters your energy. Pause long enough to choose the route before accelerating.',
 'Where do you want your effort to arrive?', ['direction','discipline','momentum']),
('Strength','The Gentle Roast','A gentle woman in a yellow dress calmly befriends a lion beside a steaming copper roaster. She offers an ivory cup; an infinity-shaped curl of steam, flowers and warm light.',
 'Warmth can be stronger than force. Meet a fierce feeling with patience and let steady kindness guide your next action.',
 'Pretending not to feel angry is not the same as mastering anger. Name it without letting it choose your behavior.',
 'Where could a gentler response show more courage?', ['courage','patience','compassion']),
('The Hermit','The Quiet Corner','An older solitary reader in a long coat holds a small glowing coffee cup like a lantern outside a dark closed cafe. A distant star and a single path through blue night.',
 'Take the quiet corner for a while. Step away from the noise and give your own thoughts a chance to become clear.',
 'Solitude can become avoidance if the door never opens. Rest, reflect and decide when to rejoin the table.',
 'What can you hear more clearly when you sit alone?', ['solitude','reflection','wisdom']),
('Wheel of Fortune','The Grind Goes Round','A large circular vintage coffee grinder wheel surrounded by coffee beans and four seasons, with four whimsical diner regulars at its corners. One rising cup and one descending cup show a turning cycle.',
 'The daily grind is always turning. Adapt to the change in front of you and notice which opportunities this part of the cycle brings.',
 'You cannot control every turn, but you can choose how to respond. Do not confuse bad timing with a permanent verdict.',
 'What is changing, and what response is yours to choose?', ['cycles','change','opportunity']),
('Justice','The Fair Measure','An upright cafe accountant in red sits behind a counter with balanced brass scales holding two equal coffee scoops. One straight silver spoon stands vertically; a receipt and clear square tiles.',
 'Measure honestly. Look at the facts, consider the effect on others and let a fair decision be more important than a convenient one.',
 'A selective account changes the result. Include the details that do not flatter your preferred answer.',
 'What would a fair exchange look like here?', ['fairness','truth','accountability']),
('The Hanged Man','The Slow Drip','A relaxed acrobat hangs safely upside down by one foot from a cafe awning, next to a suspended glass drip-coffee brewer. A halo of steam and a serene turquoise background.',
 'Some brews improve when you stop pushing them. Change your viewpoint and allow a useful pause to do its work.',
 'Waiting can become a habit with no purpose. Know what this pause is giving you, and when it has given enough.',
 'What becomes visible if you look at the situation upside down?', ['pause','perspective','surrender']),
('Death','The Last Drop','A skeleton diner attendant in a neat uniform clears an empty cup from an old table. Beyond an open doorway is a bright new cafe morning, a white flower and a fresh green coffee seedling. Poetic, non-graphic.',
 'An old cup has reached its last drop. Let a finished chapter end so that a new ritual can have room to begin.',
 'Keeping an empty cup does not bring the drink back. Notice what you are holding because you fear the space it leaves.',
 'What are you ready to clear from the table?', ['ending','transition','renewal']),
('Temperance','The Perfect Blend','A graceful apron-wearing figure pours coffee and cream between two pitchers, one foot on the diner floor and one near a garden pool. Steam forms a balanced arch above the cup.',
 'Find the blend that lets each ingredient remain itself. Patience, proportion and a small adjustment can create a sustainable rhythm.',
 'Swinging between extremes can disguise a need for rest. Make a modest change you can actually keep.',
 'What needs a little more space, and what needs a little less?', ['balance','patience','integration']),
('The Devil','The Extra Shot','A theatrical horned coffee salesman presides over a towering espresso machine while two adults wear loose chains they could remove. Oversized coffee cups, comic temptation, cherry-red glow. No words.',
 'Notice the habit that promises energy but takes your freedom. Look honestly at what keeps you returning to a cup you no longer enjoy.',
 'Shame can tighten the same loop. Recognize your choices and begin loosening the chain one link at a time.',
 'Which comforting habit has started asking too much of you?', ['attachment','temptation','awareness']),
('The Tower','The Coffee Spill','A lightning bolt strikes an overbuilt tower of stacked coffee cups on a cafe counter. Cups tumble through graphic red and yellow bursts, coffee splashes dramatically, no injured people.',
 'A shaky stack cannot stand forever. When a familiar arrangement breaks, look for the truth that the spill has made impossible to ignore.',
 'Holding the wobbling cups tighter may prolong the collapse. Protect what matters and release what never had a stable base.',
 'What could you rebuild on a more honest foundation?', ['disruption','truth','rebuilding']),
('The Star','The Midnight Refill','A hopeful waitress beneath eight bright stars pours fresh water from two turquoise coffee pitchers, one into a small pool and one onto a coffee seedling. One large yellow star, serene late-night diner sky.',
 'Hope returns by small refills. Receive a little care, tend one living thing and trust the steady work of renewal.',
 'You may be overlooking what restores you because it is quiet. Let a modest source of hope count.',
 'What could gently refill your energy today?', ['hope','restoration','trust']),
('The Moon','The Decaf Dream','A huge cream moon above a mysterious night diner, with a dog and a wolf beside the entrance, a winding road, reflective coffee puddle and a small lobster emerging from it. Dreamlike turquoise and ink.',
 'The night shift changes the shapes you see. Stay curious about uncertainty and separate a feeling from a fact before you decide.',
 'A worrying story grows quickly in dim light. Check one concrete detail before accepting the whole dream as truth.',
 'What do you know, and what are you imagining?', ['uncertainty','dreams','intuition']),
('The Sun','The Bright Breakfast','A joyful child safely rides a small white pony past a sunlit outdoor diner breakfast table. Huge smiling yellow sun, four sunflowers, cherry-red banner with no text, a bright ivory coffee cup.',
 'Let a bright morning be a bright morning. Share your joy, see what is working and allow a simple pleasure without earning it first.',
 'Trying to appear cheerful can hide what you need. Seek the kind of warmth that welcomes the whole of you.',
 'What deserves a little celebration right now?', ['joy','clarity','vitality']),
('Judgement','The Wake-Up Call','A radiant diner messenger blows a golden trumpet over a vintage alarm clock as cafe regulars rise from red booths and open their curtains. Sunlight and coffee steam sweep upward in a bold awakening composition.',
 'A wake-up call asks for an honest response. Bring what you have learned into a fresh decision instead of repeating yesterday automatically.',
 'Self-criticism can drown out the invitation to change. Review the past without turning it into your identity.',
 'What are you ready to do differently after seeing the pattern?', ['awakening','review','calling']),
('The World','The Open Cafe','A joyful dancer holds two coffee stirrers inside an oval wreath of coffee leaves. Four diner mascots at the corners represent eagle, lion, bull and human; completed breakfast table and balanced turquoise/red forms.',
 'The whole cafe is open. Recognize a completed journey, enjoy the connections it created and carry its lessons into your next beginning.',
 'Rushing to a new goal can prevent you from receiving this one. Give completion a moment before opening the next door.',
 'What journey can you acknowledge as complete?', ['completion','integration','belonging']),
]

RANKS = ['Ace','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten','Page','Knight','Queen','King']
# Each suit preserves the traditional tarot name and meaning; the cafe provides its own visual language.
MINORS = {
'Wands': [
('The Fresh Spark','A hand emerging from coffee steam offers one sprouting cinnamon stirrer above a bright cafe garden.', 'A fresh idea has warmth in it. Give the spark one practical place to begin before you ask whether it will last.', 'An idea can cool while you wait for perfect conditions. Choose a first experiment rather than another reason to delay.', 'What small experiment would give your idea a real start?', ['inspiration','initiative','energy']),
('The Window Seat','A cafe planner at a window holds one long cinnamon stirrer beside a second mounted upright; a tiny globe and two possible roads.', 'You have a promising view beyond the familiar table. Explore the possibilities and decide how far you want to take this idea.', 'Planning can become a comfortable substitute for beginning. Identify the decision that turns possibility into a route.', 'Which direction would you choose if the first step were small?', ['planning','vision','choice']),
('The Next Branch','A roaster stands beside exactly three upright wooden stirrers, watching a delivery truck approach a distant cafe.', 'Your first effort is already moving beyond you. Look ahead, prepare to receive a response and consider how your work could grow.', 'Expecting an immediate return may hide the progress already made. Check the route and give the delivery time.', 'What would help you prepare for the next stage?', ['expansion','foresight','progress']),
('The Cafe Opening','Exactly four wooden stirrers support a garland over a diner entrance where two friends celebrate with cups.', 'A welcoming space is ready to be enjoyed. Celebrate a milestone and let the people who helped you feel part of it.', 'A perfect party is less important than belonging. Make the invitation easier to accept.', 'Who would you like to share this milestone with?', ['celebration','home','community']),
('The Busy Counter','Five energetic baristas each carry one wooden stirrer as they negotiate space around a busy espresso counter, playful competition.', 'Many ideas are crowding the counter. Let a useful disagreement improve the brew, and be clear about the task you share.', 'Every conversation becomes exhausting when you treat it as a contest. Decide what is worth debating and what can be shared.', 'What common goal could make this disagreement useful?', ['competition','friction','practice']),
('The Winning Roast','A proud roaster in a delivery scooter parade holds a wooden stirrer with a laurel wreath; five more stirrers raised by admirers.', 'Your effort has been noticed. Accept the recognition, thank the people behind it and remember what made the work valuable.', 'Applause is a moment, not a permanent source of direction. Keep success connected to your actual values.', 'What achievement can you receive without minimizing it?', ['recognition','confidence','achievement']),
('The Last Free Table','A determined barista on a raised cafe platform holds one wooden stirrer while six others rise below the ledge.', 'Protect the position you have earned. You can stay open to discussion while still being clear about what you will defend.', 'Defending every corner leaves no energy for the work. Choose the boundary that truly matters.', 'Which part of your position deserves a clear boundary?', ['defense','courage','conviction']),
('The Flying Orders','Exactly eight cinnamon stirrers fly diagonally across a turquoise sky over a coffee delivery road, swift clean motion.', 'Things are moving quickly now. Answer clearly, send the message and make room for momentum without losing your direction.', 'Rapid activity can become crossed messages. Confirm the essentials before adding more speed.', 'Which message or action is ready to move?', ['speed','communication','movement']),
('The Late Shift','A weary but alert barista with a bandage on the forehead holds one wooden stirrer; eight upright behind form a fence.', 'You have kept going through a long shift. Protect your energy, keep a useful boundary and let experience support you.', 'Staying on guard all the time can make rest feel unsafe. Notice who or what can help you set the cup down.', 'Where could support make persistence less exhausting?', ['resilience','boundaries','experience']),
('The Overloaded Tray','A cafe worker carries exactly ten long wooden stirrers bundled awkwardly toward a diner door, struggling with too much.', 'The tray is carrying more than one person needs to hold. Finish what matters, share the load and question the extra obligation.', 'Being needed for everything can become a burden you maintain yourself. Ask what can be delegated or released.', 'What can you take off your tray today?', ['burden','responsibility','overwork']),
('The Curious Apprentice','An enthusiastic young cafe apprentice studies a single sprouting wooden stirrer beside an open roasting workshop.', 'Follow the curiosity that makes you want to try. A beginner can bring fresh energy without having all the answers.', 'Excitement can jump from idea to idea without learning from any. Stay with one experiment long enough to discover something.', 'What are you curious enough to practice?', ['curiosity','discovery','enthusiasm']),
('The Espresso Express','A bold courier rides a red scooter through a desert road, holding a single tall cinnamon stirrer like a lance.', 'Bring your energy to a clear adventure. Courage is useful when you give it somewhere worth arriving.', 'A dramatic departure can leave unfinished cups behind. Choose what deserves your commitment after the excitement fades.', 'What adventure deserves both enthusiasm and follow-through?', ['adventure','drive','boldness']),
('The Spark Queen','A confident cafe hostess on a yellow chair holds one wooden stirrer and a sunflower, with a black cat at her feet.', 'Your warmth can make the whole room braver. Lead with confidence and create a welcome that lets other people shine too.', 'You do not have to perform brightness every minute. Confidence can include asking for space or help.', 'How can your presence make someone else feel welcome?', ['confidence','warmth','independence']),
('The Roast King','An assured roastery founder sits on a red chair with salamander motifs, holding one sprouting wooden stirrer and surveying a cafe garden.', 'Give a strong vision a reliable direction. Lead with purpose, invite useful ideas and make the next step clear enough to follow.', 'A forceful vision can lose the people meant to share it. Listen before assuming everyone sees the same destination.', 'What would make your vision easier for others to join?', ['vision','leadership','enterprise']),
],
'Cups': [
('The Open Heart','One huge ivory coffee cup overflows with five graceful streams into a pool, a white dove above and coffee blossoms below.', 'Let something kind reach you. A fresh feeling, a new connection or a generous moment can begin with simply receiving it.', 'A closed cup cannot be refilled. Notice whether protecting yourself has also kept ordinary kindness outside.', 'What feeling are you ready to welcome?', ['openness','love','renewal']),
('The Shared Table','Two people exchange exactly two ivory coffee cups across a small diner table beneath a winged lion emblem.', 'Meet someone cup for cup. Mutual respect grows when both people can offer honestly and receive without keeping score.', 'Harmony needs more than politeness. Name the imbalance that keeps one person doing all the pouring.', 'What would make this exchange feel mutual?', ['partnership','reciprocity','connection']),
('The Coffee Club','Three friends in 1950s dresses raise exactly three ivory coffee cups in a circle amid flowers and pastries.', 'Friendship deserves a place on the calendar. Enjoy the people who make the everyday lighter and share what is good.', 'A full social table can still leave someone outside. Notice who needs a genuine invitation.', 'Who would you love to gather for an unhurried cup?', ['friendship','celebration','support']),
('The Unnoticed Refill','A thoughtful person sits under a coffee plant beside exactly three untouched cups, while a hand in steam offers a fourth.', 'You may need a pause before another invitation. Sit with what you feel, then notice the quiet offer you might be missing.', 'Withdrawal can turn every offer into more noise. Check whether you need rest, variety or a real conversation.', 'Which small invitation could you see with fresh eyes?', ['contemplation','apathy','possibility']),
('The Spilled Coffee','A figure in a dark coat looks at exactly three spilled cups; two upright cups remain behind, with a bridge to a cafe.', 'A disappointment deserves to be felt. When you are ready, turn toward the two cups still standing and the support still available.', 'Replaying the spill can hide what remains. Grief and a next step can share the same table.', 'What is still here for you, even after this loss?', ['grief','perspective','recovery']),
('The Familiar Cup','Two children in a safe cafe courtyard exchange flowers in one of exactly six ivory cups filled with blossoms.', 'A familiar kindness can remind you of what matters. Receive a memory warmly and bring its good part into the present.', 'Nostalgia can polish away the difficult details. Let the past offer tenderness without making it your only home.', 'What simple kindness from the past could you offer today?', ['memory','kindness','innocence']),
('The Menu of Dreams','Exactly seven cups float in coffee steam containing a heart, jewels, a small castle, a snake, a laurel, a mask and a cloud.', 'Many appealing possibilities are on the menu. Imagine freely, then compare what each choice would ask of your real life.', 'An attractive picture is not a complete plan. Choose one option to explore with facts and experience.', 'Which possibility are you ready to test rather than only imagine?', ['options','imagination','discernment']),
('The Table You Leave','A traveler walks away from exactly eight stacked coffee cups under a crescent moon, toward a quiet mountain path.', 'You can leave a familiar table when it no longer nourishes you. Honor what it gave and make room for a deeper need.', 'Leaving in search of a perfect cup can become endless wandering. Be honest about what you are seeking.', 'What need is asking you to move beyond the familiar?', ['departure','search','letting go']),
('The Satisfied Regular','A content diner regular sits with folded arms in front of exactly nine ivory cups arranged on a curved shelf.', 'Enjoy the good cup in front of you. Recognize a wish fulfilled and allow satisfaction without immediately adding another demand.', 'Comfort can become a display that covers a different hunger. Ask whether the pleasure feels good from the inside.', 'What can you appreciate without needing to improve it?', ['satisfaction','pleasure','gratitude']),
('The Happy Cafe','A happy multigenerational family outside a bright cafe beneath a rainbow holding exactly ten ivory cups, two children playing.', 'A shared sense of home is worth tending. Make space for affection, belonging and the ordinary rituals that hold people together.', 'The picture of a happy family can become a rule no one can live inside. Let real feelings have a place in belonging.', 'What small ritual strengthens the people you call home?', ['belonging','harmony','family']),
('The Sweet Surprise','A young cafe server studies one coffee cup with a small friendly fish peeking out, standing beside a turquoise sea.', 'Be open to a tender surprise. A creative thought or a sincere message may arrive in a form you did not expect.', 'A feeling needs care before it becomes a story about someone else. Listen to it without rushing to conclusions.', 'What small creative or emotional message is asking for attention?', ['sensitivity','creativity','surprise']),
('The Coffee Invitation','A romantic courier on a calm white horse carries one ivory coffee cup along a cafe-lined river path.', 'Make a thoughtful invitation. Let imagination and feeling become a gesture someone can actually receive.', 'A beautiful promise can remain only a performance. Match your words with a gesture you are willing to keep.', 'What sincere invitation could you offer today?', ['romance','idealism','invitation']),
('The Listener','A compassionate woman by the ocean sits in a shell-shaped cafe chair, holding one ornate lidded coffee cup and listening calmly.', 'Make room for a feeling without being swept away by it. Compassion includes understanding yourself as well as listening to others.', 'Taking in every mood can make your own voice disappear. Keep a gentle boundary around what is yours.', 'What would compassionate listening sound like for you?', ['empathy','intuition','care']),
('The Calm Host','A composed cafe host in a blue suit sits on a floating red booth above calm waves, holding one cup and one spoon.', 'Stay steady enough to welcome strong feelings. You can care deeply and still make a measured, responsible choice.', 'Appearing calm is not the same as being honest. Let someone trusted know what is moving beneath the surface.', 'How can you respond with both feeling and steadiness?', ['composure','compassion','maturity']),
],
'Swords': [
('The Clear Spoon','One upright silver coffee spoon emerges from a cloud of steam, crowned with a laurel and a sharp sunburst over mountains.', 'A clear thought can cut through a crowded morning. Name the truth plainly and let it guide your next decision.', 'Clarity does not require cutting someone down. Separate a useful truth from the urge to win.', 'What can you say more simply and honestly?', ['clarity','truth','breakthrough']),
('The Pause Before Choosing','A blindfolded cafe patron crosses exactly two long silver spoons before a moonlit diner window and calm sea.', 'There is a choice you cannot hold forever. Pause long enough to gather what you need, then open your eyes to both sides.', 'Avoiding the choice is already shaping the result. Ask which missing fact would actually help you decide.', 'What information would make this decision more honest?', ['decision','stalemate','balance']),
('The Bitter Cup','Exactly three silver coffee spoons pierce a large stylized cherry-red heart beneath a rainy turquoise cafe window. Symbolic, no gore.', 'A painful truth can be named without making it your whole story. Let the hurt be real and give it room to heal.', 'Rehearsing the same wound may deepen it. Seek a conversation or a boundary that moves you toward care.', 'What needs to be acknowledged before healing can begin?', ['heartbreak','truth','healing']),
('The Closed Sign','A resting figure on a cafe bench beneath a stained-glass window, three silver spoons above and one laid horizontally below. No text.', 'Put the conversation down for a while. Recovery is part of clear thinking, and the next answer may need a rested mind.', 'A pause becomes avoidance when you never choose a return. Rest with a gentle plan for rejoining the day.', 'What would a real mental break look like?', ['rest','recovery','stillness']),
('The Empty Victory','A smug cafe patron holds three silver spoons as two others walk away, leaving exactly two spoons on the checkered floor.', 'Consider the price of being right. A victory that empties the table may ask for a different way to handle disagreement.', 'Returning to the argument to prove one more point can keep it alive. Decide whether repair or departure serves you better.', 'What is this conflict costing your connection?', ['conflict','ego','consequences']),
('The Quieter Cafe','A boat carries two passengers and exactly six upright silver coffee spoons across water toward a peaceful distant diner.', 'Move toward a calmer place, even if the journey is quiet. You can carry your experience without keeping the same conditions.', 'A new table does not erase every old worry. Bring support for the feelings traveling with you.', 'What would make your next environment more peaceful?', ['transition','support','perspective']),
('The Borrowed Spoons','A sly diner patron quietly carries five silver spoons away, leaving exactly two behind and glancing back at a cafe door.', 'Use strategy with a clean conscience. Think independently, but check whether your shortcut is creating a cost someone else must carry.', 'Secrecy can make a small issue harder to repair. Be honest about what you are avoiding or taking for granted.', 'Where would transparency make your plan stronger?', ['strategy','secrecy','integrity']),
('The Crowded Mind','A loosely bound and blindfolded person stands surrounded by exactly eight silver spoons in a shallow coffee puddle, a visible open path nearby.', 'A crowded thought can feel like a locked room. Look for the opening you have not tested and ask for another viewpoint.', 'Self-blame narrows the view further. Separate an actual limit from a story about what you cannot do.', 'What is one possibility outside your usual explanation?', ['restriction','beliefs','perspective']),
('The Three-AM Cup','An anxious diner regular sits awake on a bed above a checkered quilt, exactly nine silver spoons lined on a deep-blue wall.', 'A tired mind can brew a frightening night. Bring the worry into daylight, name it and let support help you carry it.', 'Trying to solve every fear at once keeps the pot boiling. Choose one concrete concern and one kind next step.', 'Which worry could become smaller if spoken aloud?', ['anxiety','reflection','support']),
('The Last Argument','Exactly ten silver spoons lie across a crumpled cafe apron on the floor. A spilled dark cup and a warm new dawn through the window. No body, no gore.', 'A difficult pattern has reached its limit. Let the argument end and begin caring for what comes after it.', 'Expecting the worst again can keep yesterday in charge. Notice the first sign that this chapter is already changing.', 'What can begin once you stop reopening the same ending?', ['ending','release','recovery']),
('The Sharp Question','An alert young cafe journalist stands on a breezy hill beside a diner, holding one long silver coffee spoon upright, papers fluttering.', 'Ask the question that opens the view. Curiosity becomes useful when you listen as carefully as you challenge.', 'Quick conclusions can outrun what you know. Check the source before delivering a confident answer.', 'Which assumption could you investigate?', ['curiosity','alertness','learning']),
('The Fast Reply','A determined messenger on a white horse charges past a cafe holding one silver spoon, wind and diagonal clouds.', 'Act decisively when the facts are clear. Direct your energy toward a useful answer instead of simply the fastest reply.', 'Sharp words travel quickly and return slowly. Take one breath before turning conviction into a message.', 'What deserves a clear response, and what deserves a pause?', ['determination','urgency','focus']),
('The Honest Editor','An independent woman in a crisp suit sits on a cloud-pattern cafe chair, holding one upright silver spoon and extending an open hand.', 'Be clear without closing your heart. Experience can help you set an honest boundary and hear another person without surrendering it.', 'A protective edge can cut off a useful conversation. Keep the boundary and soften the delivery where you can.', 'What boundary can you communicate with both clarity and care?', ['discernment','boundaries','independence']),
('The Clear Decision','A thoughtful cafe judge in a blue suit sits squarely on a high-backed chair with butterflies, holding one silver spoon like a straight scepter.', 'Use reason with responsibility. Consider the evidence, make the standard clear and choose what you can explain honestly.', 'A correct argument can still lack humanity. Include the people affected when weighing the decision.', 'What principle should guide this choice?', ['reason','authority','judgement']),
],
'Pentacles': [
('The First Coffee Token','A hand in steam offers one large golden token engraved only with a coffee bean, above a cafe garden gate and a grounded path.', 'A practical opportunity is ready to be planted. Give the idea attention, a modest resource and a realistic first step.', 'Waiting for an impressive opportunity can hide a workable small one. Check what is available now.', 'What small investment of time could grow?', ['opportunity','resources','beginning']),
('The Balanced Order','A cheerful barista juggles exactly two golden coffee-bean tokens inside an infinity ribbon; two ships on waves beyond the cafe.', 'Keep a flexible rhythm between your responsibilities. A useful balance moves with the day instead of holding everything still.', 'Constant juggling can hide an overloaded schedule. Decide what can be simplified before adding another order.', 'What would make your responsibilities easier to carry?', ['balance','adaptability','priorities']),
('The Cafe Blueprint','An architect, builder and barista collaborate over a cafe plan under an arch containing exactly three golden coffee-bean tokens.', 'Good work improves when different skills share the table. Make the task clear and respect the contribution each person brings.', 'Working together needs more than being in the same room. Agree on the standard and who is doing what.', 'Whose skill would make this work better?', ['teamwork','craft','learning']),
('The Saved Tokens','A cafe owner clutches one golden coffee token, with one balanced on the hat and two under the feet, exactly four, stiff closed posture.', 'Security matters, and so does how you hold it. Protect useful resources without making every exchange feel like a loss.', 'A tight grip can keep help and possibility outside. Ask what amount of flexibility you can safely allow.', 'What are you protecting, and what might you be restricting?', ['security','control','resources']),
('The Warm Window','Two tired travelers pass a warmly lit cafe window containing exactly five golden coffee tokens arranged in stained glass; one traveler uses a crutch.', 'A difficult stretch does not have to be faced alone. Notice the warm window and allow yourself to ask for practical support.', 'Feeling excluded can make every door look closed. Test one real source of help before assuming none exists.', 'Where could you ask for a little practical support?', ['hardship','support','belonging']),
('The Fair Refill','A cafe owner distributes coffee tokens to two waiting guests while holding balanced scales; exactly six golden coffee-bean tokens visible.', 'Offer and receive with dignity. A generous exchange respects the person on both sides of the counter.', 'Help can become control when it comes with hidden conditions. Make the terms of the exchange clear.', 'How could you make this exchange more respectful?', ['generosity','reciprocity','fairness']),
('The Growing Beans','A patient gardener leans on a tool beside a coffee bush holding exactly seven golden coffee-bean tokens, considering the harvest.', 'Pause to see what your work is growing. Patience is useful when you also assess the method and make a thoughtful adjustment.', 'Waiting longer does not improve a method that is not working. Look at the evidence before adding more effort.', 'What is this effort returning, and what could you adjust?', ['patience','assessment','growth']),
('The Practiced Pour','A focused barista engraves a coffee-bean token at a small workbench, exactly eight golden tokens in total arranged nearby.', 'Craft grows through attentive repetition. Practice the part you can improve and let steady care become visible in the work.', 'Perfecting every detail can delay sharing the result. Choose a useful standard and finish the next piece.', 'Which part of your craft deserves focused practice?', ['practice','craft','dedication']),
('The Garden Cafe','An independent woman in an elegant yellow dress stands in a lush coffee garden with a falcon on her wrist and exactly nine golden coffee tokens.', 'Enjoy what your care has made possible. Independence includes appreciating a comfortable moment and trusting the skills that built it.', 'A polished setting can become another task to maintain. Let your success include genuine ease.', 'What part of your progress can you enjoy today?', ['independence','comfort','self-respect']),
('The Family Roastery','An elder, younger adults and two dogs gather beneath a cafe arch with exactly ten golden coffee-bean tokens forming a tree-like arrangement.', 'Consider what can support people beyond this morning. Build a useful tradition, share knowledge and care for the foundations others inherit.', 'A legacy can become an expectation nobody chose. Keep the support and let the next generation shape its own recipe.', 'What knowledge or habit would you like to pass on?', ['legacy','stability','community']),
('The Roasting Student','A studious young coffee apprentice holds one golden coffee-bean token carefully, with a notebook and a newly planted garden.', 'Learn something you can put into practice. Give a promising project patient attention instead of expecting instant mastery.', 'Collecting plans can feel like learning while nothing changes. Try the simplest practical exercise.', 'What can you learn by doing rather than only reading?', ['study','opportunity','practice']),
('The Steady Delivery','A dependable courier on a stationary dark horse holds one golden coffee token beside carefully tended coffee fields and a cafe road.', 'Reliable progress can be quiet. Keep the useful routine and finish the work in a way someone can count on.', 'Consistency becomes a rut when the purpose disappears. Review the routine and keep the parts that still serve it.', 'Which dependable action would help most today?', ['reliability','patience','work']),
('The Generous Kitchen','A practical cafe proprietor sits in a garden chair, holding one golden coffee token, with coffee cherries, pastries and a small rabbit.', 'Make care tangible. A warm meal, a useful repair or a steady welcome can turn a good intention into support someone can feel.', 'Caring for everyone can hide your own need for rest. Let practical kindness include your body and your time.', 'What practical act would make someone feel cared for?', ['nurturing','resourcefulness','comfort']),
('The Established Roastery','An accomplished roastery owner sits on a bull-carved chair amid coffee vines, holding one large golden coffee token and a coffee pot.', 'Steward what you have built with patience. Experience and sound habits can make a generous, stable place for others to grow.', 'Success can become a reason to resist every change. Let good stewardship include learning a better method.', 'How can your resources create lasting support?', ['stability','stewardship','prosperity']),
],
}

STYLE = ('Finished flat portrait tarot artwork, original 1950s diner pop-art illustration. '
         'Confident black ink contours, cherry red, turquoise, butter yellow, warm ivory and espresso brown; '
         'subtle halftone dots, lightly misregistered screenprint texture, elegant graphic storytelling. '
         'NOT photorealistic, NOT 3D, no modern devices, no signature or watermark. '
         'Warm ivory rounded card border, small number centered at top, large illustration in middle, '
         'clear ivory title panel at bottom with bold dark uppercase title and a smaller coffee subtitle. ')

records = []
briefs = []
def add(i, name, subtitle, scene, reading, shadow, action, keywords, suit, number):
    code = f'cf{i:02d}'
    slug = 'coffee-the-first-sip' if i == 0 else 'coffee-' + re.sub(r'[^a-z0-9]+','-',name.lower()).strip('-')
    records.append(dict(slug=slug,code=code,deck='coffee',number=number,name=name,subtitle=subtitle,
                        reading=reading,shadow=shadow,action=action,keywords=keywords,suit=suit,index=i,
                        arcana=name if i < 22 else 'Minor Arcana',
                        image=f'/images/coffee/{code}.webp',thumbnail=f'/images/coffee/{code}-thumb.webp'))
    briefs.append(dict(code=code,number=number,title=name.upper(),subtitle=subtitle.upper(),scene=scene))
for i, c in enumerate(MAJORS):
    add(i, *c, 'Major Arcana', ROMAN[i])
for s, suit in enumerate(['Wands','Cups','Swords','Pentacles']):
    for r, c in enumerate(MINORS[suit]):
        subtitle,scene,reading,shadow,action,keywords = c
        add(22+s*14+r,f'{RANKS[r]} of {suit}',subtitle,scene,reading,shadow,action,keywords,suit,RANKS[r])
assert len(records) == len(briefs) == 78
assert len({c['slug'] for c in records}) == len({c['code'] for c in records}) == 78
(ROOT/'lib/coffee-card-data.json').write_text(json.dumps(records,indent=2)+'\n')
(ROOT/'design').mkdir(exist_ok=True)
sheet_prompts = []
for start in range(0,78,6):
    group = briefs[start:start+6]
    prompt = ('Use case: illustration-story. Asset type: a print sheet of six finished Coffee Tarot cards. '
              'Create a SQUARE 2048 x 2048 or higher-resolution image with an EXACT 3-column by 2-row grid, '
              'six equally sized portrait cards, each 2:3 width-to-height. No outer margin, no gaps between '
              'the six cells, straight regular grid. Each card fills its cell from edge to edge. '
              'All SIX cards must be distinct and fully drawn, with the whole border and readable title. '
              + STYLE + 'Do not add any words beyond the exact number, title and subtitle specified for each cell. '
              'Use the same border, typeface, proportions and palette across all six. No sheet title. '
              'Reading order: top-left, top-middle, top-right, bottom-left, bottom-middle, bottom-right.\n')
    for j,c in enumerate(group):
        prompt += f"Cell {j+1}: number {c['number']}; title (verbatim) \"{c['title']}\"; subtitle (verbatim) \"{c['subtitle']}\". Scene: {c['scene']}\n"
    sheet_prompts.append(dict(id=f'sheet-{start//6+1:02d}',codes=[c['code'] for c in group],prompt=prompt))
prompt_path=ROOT/'design/coffee-popart-prompts.json'
prior=json.loads(prompt_path.read_text()) if prompt_path.exists() else {}
prompt_set=dict(style=STYLE,tool='built-in image_gen',cards=briefs,sheets=sheet_prompts)
for key in ['cover_prompt','back_prompt','corrections']:
    if key in prior: prompt_set[key]=prior[key]
prompt_path.write_text(json.dumps(prompt_set,indent=2)+'\n')
print('Authored 78 Coffee Tarot card records and 13 original six-card illustration sheet prompts.')
