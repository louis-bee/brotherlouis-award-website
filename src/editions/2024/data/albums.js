// 年度专辑数据：首页（分类列表）与详情页共用同一份数据源
// image 为相对 src/assets 的路径，由 utils/assets.js 解析为最终 URL

export const ALBUM_CATEGORIES = [
  { type: 1, label: '年度流行专辑' },
  { type: 2, label: '年度摇滚专辑' },
  { type: 3, label: '年度电音专辑' },
  { type: 4, label: '年度考古专辑' }
]

export const ALBUMS = [
  {
    id: 1,
    type: 1,
    name: 'Imaginal Disk',
    artist: 'Magdanela Bay',
    date: '2024-08-23',
    image: 'album/Imaginal Disk.webp',
    description: '全年最爱！！！\n\nMagdanela Bay的第二张专辑。从专辑的制作，视觉效果，乃至巡演，整个音乐项目都保持着非常完整的概念。专辑中既有天马行空的想法，同时又不失流行悦耳的听感。复古，合成器流行，新迷幻，Disco，电子......时而冷静，时而狂热，前后呼应。听着听着就会发现自己已经深陷进imaginal disk所创造的迷幻世界里了，后劲十足的，意犹未尽的......\n\nWatching TV、Tunnel Vision、Death & Romance、Fear, Sex、The Ballad of Matt & Mica\n推荐不过来了建议整张一起听'
  },
  {
    id: 2,
    type: 1,
    name: 'BRAT',
    artist: 'Charli xcx',
    date: '2024-06-07',
    image: 'album/brat.webp',
    description: '事已至此，先发疯吧\n\nMean girls、360、Talk talk、Von dutch、Apple'
  },
  {
    id: 3,
    type: 1,
    name: 'Bright Future',
    artist: 'Adrianne Lenker',
    date: '2024-03-22',
    image: 'album/Bright Future.webp',
    description: '很美很美很美的民谣。\n\n"Bright Future并不真的是光明未来，而是一个讽刺我们没有未来这一事实的标题，Lenker在这张专辑时不时的提到了这一点。\n重点不是世界末日，而是世界末日之前的每一刻。你无可救药地坠入爱河，并希望自己能继续得到希望与机会。"\n\nFool、Real House、Free Treasure、Vampire Empire'
  },
  {
    id: 4,
    type: 1,
    name: 'Short n\' Sweet',
    artist: 'Sabrina Carpenter',
    date: '2024-08-23',
    image: 'album/Short n Sweet.webp',
    description: 'short n sweet的流行口水歌\n\nGood Graces、Taste、Espresso、Dumb & Poetic'
  },
  {
    id: 5,
    type: 2,
    name: 'My Method Actor',
    artist: 'Nilüfer Yanya',
    date: '2024-09-13',
    image: 'album/My Method Actor.webp',
    description: '听感很流畅的一张indie rock，舒缓中却是冷静的控诉。\n\nBinding、Call It Love、Like I Say (I runaway)'
  },
  {
    id: 6,
    type: 2,
    name: 'MADRA',
    artist: 'NewDad',
    date: '2024-01-26',
    image: 'album/MADRA.webp',
    description: '好听(盯)的Dream Pop\n你怎么知道我今年去看他们现场了?\n\nAngel、Dream of Me、Change My Mind、In My Head'
  },
  {
    id: 7,
    type: 2,
    name: 'no, no!',
    artist: '张醒婵',
    date: '2024-05-13',
    image: 'album/nono.webp',
    description: '淤青了吗？！、世界的B面、从A到Z、词汇字母一短篇巨著一、风之电话亭'
  },
  {
    id: 8,
    type: 2,
    name: 'Romance',
    artist: 'FONTAINES D.C.',
    date: '2024-08-23',
    image: 'album/Romance.webp',
    description: '来自爱尔兰的后朋克复兴浪潮。\n\nStarburster、Death Kink、Bug、Here\'s The Thing'
  },
  {
    id: 9,
    type: 3,
    name: 'EVERYTHING YOU\'VE EVER SEEN',
    artist: 'Chet Porter',
    date: '2024-05-24',
    image: 'album/Everything you.webp',
    description: '很走心的future bass，今年最喜欢的电子专辑！\n\nDon\'t Lose This Moment Searching For Another、Today Tomorrow Forever、Things l Wish l Could Forget、Hazel\'s Interlude'
  },
  {
    id: 10,
    type: 3,
    name: 'SMILE! :D',
    artist: 'Porter Robinson',
    date: '2024-07-26',
    image: 'album/SMILE.webp',
    description: 'Taylor Swift全新力作！(bushi\n\nPorter在几年前的一场关于上一张专辑的直播中说道:"Now that I\'ve finished this, we\'re gonna do some ignorant shit...."\n\nKnock Yourself Out XD、Year of the Cup、Is There Really No Happiness？、Kitsune Maison Freestyle'
  },
  {
    id: 11,
    type: 3,
    name: 'Britpop',
    artist: 'A. G. Cook',
    date: '2024-05-11',
    image: 'album/Britpop.webp',
    description: 'Silver Thread Golden Needle、Lucifer、Crescent Sun、Soulbreaker、Soulbreaker'
  },
  {
    id: 12,
    type: 3,
    name: 'Bloom',
    artist: 'Ben Böhmer',
    date: '2024-09-27',
    image: 'album/Bloom.webp',
    description: '暖暖的Melodic Progressive House，总能在熬夜时振奋人心，陪你度过长夜。\n\nRust、Martin、Hiding、Beautiful'
  },
  {
    id: 13,
    type: 4,
    name: 'Groupies 吉他手',
    artist: '陈绮贞',
    date: '2002-08-05',
    image: 'album/groupies.webp',
    description: '一听到《我亲爱的偏执狂》的前奏响起就仿佛回到了7月份在宿舍做旅行攻略的场景......\n\n我亲爱的偏执狂、吉他手、躺在你的衣柜、黑眼圈、就算全世界与我为敌、小步舞曲'
  },
  {
    id: 14,
    type: 4,
    name: 'The Rise and Fall of Ziggy Stardust and the Spiders From Mars',
    artist: 'David Bowie',
    date: '1972-06-16',
    image: 'album/Ziggy Stardust.webp',
    description: '8月2日成功打卡专辑封面，嘻嘻\n\nSoul Love、Ziggy Stardust、Lady Stardust、Moonage Daydream、Starman'
  },
  {
    id: 15,
    type: 4,
    name: 'Different Class',
    artist: 'Pulp',
    date: '1995-10-30',
    image: 'album/Different Class.webp',
    description: '上个期末考循环曲《Underwear》\n\nUnderwear、Common People、Disco 2000、I Spy'
  },
  {
    id: 16,
    type: 4,
    name: 'POWERS',
    artist: '羊文学',
    date: '2020-12-09',
    image: 'album/POWERS.webp',
    description: '1999、powers、ghosts、おまじない'
  },
  {
    id: 17,
    type: 4,
    name: 'Seamese Dream',
    artist: 'The Smashing Pumpkins',
    date: '1993-07-27',
    image: 'album/Seamese Dream.webp',
    description: 'Cherub Rock、Luna、Hummer、Silverf**k、Today'
  },
  {
    id: 18,
    type: 4,
    name: 'Parklife',
    artist: 'Blur',
    date: '1994-04-25',
    image: 'album/Parklife.webp',
    description: 'London Loves、Tracy Jacks、Parklife、Badhead'
  },
  {
    id: 19,
    type: 4,
    name: 'The Stone Roses',
    artist: 'The Stone Roses',
    date: '1989-05-01',
    image: 'album/The Stone Roses.webp',
    description: 'She Bangs the Drums、This Is the One、I Wanna Be Adored、Made of Stone、Fools Gold'
  },
  {
    id: 20,
    type: 4,
    name: 'Hounds Of Love',
    artist: 'Kate Bush',
    date: '1985-09-16',
    image: 'album/Hounds of Love.webp',
    description: 'Waking The Witch、The Big Sky、Watching You Without Me、Running Up That Hill'
  }
]

/**
 * 按分类获取专辑
 * @param {number|string} type 分类 type（1-4）
 */
export function getAlbumsByType (type) {
  return ALBUMS.filter(album => album.type === Number(type))
}

/**
 * 按 id 获取专辑详情
 * @param {number|string} id
 * @returns {object|null} 未找到时返回 null，由页面自行兜底
 */
export function getAlbumById (id) {
  return ALBUMS.find(album => album.id === Number(id)) || null
}
