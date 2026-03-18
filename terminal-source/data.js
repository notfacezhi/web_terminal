const MOCK_DATA = {
    "美妆": {
        notes: [
            {
                id: "note_001",
                title: "2024年最火的口红色号推荐！显白又高级",
                author: "美妆达人小红",
                publishTime: "2024-03-15 14:30:25",
                likes: 12580,
                collects: 8960,
                commentCount: 1523,
                summary: "今天给大家分享几款超级显白的口红色号，无论是黄皮还是白皮都能hold住！第一款是YSL的416，这个颜色真的太绝了，薄涂日常厚涂气场全开。第二款是MAC的chili，经典的红棕色，秋冬必备...",
                crawlTime: "2024-03-18 18:45:12"
            },
            {
                id: "note_002",
                title: "平价好用的粉底液测评 | 学生党必看",
                author: "护肤小能手",
                publishTime: "2024-03-16 10:15:40",
                likes: 8920,
                collects: 6540,
                commentCount: 892,
                summary: "作为一个学生党，今天给大家测评几款平价又好用的粉底液！首先是完美日记的小细跟粉底液，这款真的性价比超高，遮瑕力度适中，持妆时间也不错。然后是花西子的空气蜜粉底液，上脸很轻薄...",
                crawlTime: "2024-03-18 18:45:15"
            },
            {
                id: "note_003",
                title: "敏感肌救星！这些护肤品我用了都说好",
                author: "敏感肌女孩",
                publishTime: "2024-03-17 09:20:18",
                likes: 15600,
                collects: 12300,
                commentCount: 2156,
                summary: "作为一个敏感肌患者，踩过无数雷之后终于找到了适合自己的护肤品！今天分享给同样是敏感肌的姐妹们。首先是薇诺娜的舒敏保湿特护霜，这个真的是我的心头好，用了之后皮肤稳定了很多...",
                crawlTime: "2024-03-18 18:45:18"
            }
        ],
        comments: {
            "note_001": [
                {
                    id: "comment_001_001",
                    user: "小仙女123",
                    content: "哇！这个色号真的太好看了，已经下单了！",
                    time: "2024-03-15 15:20:30",
                    likes: 156
                },
                {
                    id: "comment_001_002",
                    user: "美妆爱好者",
                    content: "YSL416我也有，确实很显白，但是持久度一般",
                    time: "2024-03-15 16:45:12",
                    likes: 89
                },
                {
                    id: "comment_001_003",
                    user: "黄皮女孩",
                    content: "黄皮表示真的很友好！终于找到适合的颜色了",
                    time: "2024-03-15 17:30:25",
                    likes: 234
                },
                {
                    id: "comment_001_004",
                    user: "口红收集癖",
                    content: "MAC chili是我的最爱，秋冬必备色号",
                    time: "2024-03-15 18:15:40",
                    likes: 67
                },
                {
                    id: "comment_001_005",
                    user: "学生党小美",
                    content: "请问有平价替代吗？学生党表示买不起😭",
                    time: "2024-03-15 19:20:15",
                    likes: 45
                }
            ],
            "note_002": [
                {
                    id: "comment_002_001",
                    user: "省钱小达人",
                    content: "完美日记的粉底液我也在用，确实不错！",
                    time: "2024-03-16 11:30:20",
                    likes: 78
                },
                {
                    id: "comment_002_002",
                    user: "油皮女孩",
                    content: "油皮用哪款比较好？求推荐",
                    time: "2024-03-16 12:15:35",
                    likes: 34
                },
                {
                    id: "comment_002_003",
                    user: "化妆新手",
                    content: "花西子的我买过，但是感觉不太适合我的肤质",
                    time: "2024-03-16 13:45:50",
                    likes: 23
                },
                {
                    id: "comment_002_004",
                    user: "美妆博主小李",
                    content: "测评很详细，感谢分享！已收藏",
                    time: "2024-03-16 14:20:10",
                    likes: 156
                }
            ],
            "note_003": [
                {
                    id: "comment_003_001",
                    user: "敏感肌姐妹",
                    content: "薇诺娜真的好用！我也在用这款",
                    time: "2024-03-17 10:15:30",
                    likes: 289
                },
                {
                    id: "comment_003_002",
                    user: "护肤达人",
                    content: "敏感肌一定要注意成分，不要乱用产品",
                    time: "2024-03-17 11:30:45",
                    likes: 167
                },
                {
                    id: "comment_003_003",
                    user: "烂脸女孩",
                    content: "我也是敏感肌，用了很多产品都过敏，这个可以试试吗？",
                    time: "2024-03-17 12:45:20",
                    likes: 45
                },
                {
                    id: "comment_003_004",
                    user: "学生党",
                    content: "价格怎么样？学生党能承受吗？",
                    time: "2024-03-17 13:20:15",
                    likes: 78
                },
                {
                    id: "comment_003_005",
                    user: "护肤小白",
                    content: "感谢分享！终于找到适合敏感肌的产品了",
                    time: "2024-03-17 14:35:40",
                    likes: 123
                }
            ]
        }
    },
    "穿搭": {
        notes: [
            {
                id: "note_004",
                title: "小个子女生春季穿搭指南 | 显高又时髦",
                author: "穿搭博主小个子",
                publishTime: "2024-03-14 16:20:35",
                likes: 18900,
                collects: 14200,
                commentCount: 2890,
                summary: "身高155的我终于找到了显高的穿搭秘诀！今天分享给同样是小个子的姐妹们。首先是高腰裤+短款上衣的组合，这个真的太显高了，视觉上拉长腿部比例。然后是选择竖条纹的单品，纵向延伸效果超好...",
                crawlTime: "2024-03-18 18:45:20"
            },
            {
                id: "note_005",
                title: "通勤穿搭合集 | 优雅又不失个性",
                author: "职场丽人",
                publishTime: "2024-03-13 09:30:15",
                likes: 11200,
                collects: 8900,
                commentCount: 1456,
                summary: "作为一个上班族，每天早上都在纠结穿什么。今天整理了一周的通勤穿搭，既符合职场要求又能展现个人风格。周一选择经典的黑白配，简约大方。周二可以尝试莫兰迪色系，温柔又高级...",
                crawlTime: "2024-03-18 18:45:23"
            },
            {
                id: "note_006",
                title: "春季必备单品推荐 | 这些衣服买了不后悔",
                author: "时尚买手",
                publishTime: "2024-03-12 14:15:50",
                likes: 9800,
                collects: 7600,
                commentCount: 1123,
                summary: "春天来了，又到了买买买的季节！今天给大家推荐几款春季必备单品。首先是白色衬衫，这个真的是永不过时的经典款，可以搭配任何下装。然后是牛仔外套，春秋必备，百搭又实用...",
                crawlTime: "2024-03-18 18:45:26"
            }
        ],
        comments: {
            "note_004": [
                {
                    id: "comment_004_001",
                    user: "小个子女孩",
                    content: "太实用了！我也是155，这些技巧真的有用",
                    time: "2024-03-14 17:30:20",
                    likes: 345
                },
                {
                    id: "comment_004_002",
                    user: "穿搭爱好者",
                    content: "高腰裤真的是小个子的救星！",
                    time: "2024-03-14 18:15:45",
                    likes: 234
                },
                {
                    id: "comment_004_003",
                    user: "时尚达人",
                    content: "竖条纹确实显高，我一直在穿",
                    time: "2024-03-14 19:20:30",
                    likes: 156
                }
            ],
            "note_005": [
                {
                    id: "comment_005_001",
                    user: "上班族小美",
                    content: "通勤穿搭太难了，这个合集太有用了！",
                    time: "2024-03-13 10:30:15",
                    likes: 189
                },
                {
                    id: "comment_005_002",
                    user: "职场新人",
                    content: "莫兰迪色系真的很适合职场，温柔又专业",
                    time: "2024-03-13 11:45:20",
                    likes: 123
                }
            ],
            "note_006": [
                {
                    id: "comment_006_001",
                    user: "购物狂",
                    content: "白衬衫我有好几件了，确实百搭",
                    time: "2024-03-12 15:20:30",
                    likes: 98
                },
                {
                    id: "comment_006_002",
                    user: "学生党",
                    content: "牛仔外套是我的最爱，春秋必备！",
                    time: "2024-03-12 16:30:45",
                    likes: 67
                }
            ]
        }
    },
    "美食": {
        notes: [
            {
                id: "note_007",
                title: "在家也能做的网红甜品 | 零失败教程",
                author: "烘焙小能手",
                publishTime: "2024-03-11 15:40:20",
                likes: 22300,
                collects: 18900,
                commentCount: 3456,
                summary: "今天教大家做几款超火的网红甜品，步骤超简单，新手也能轻松搞定！首先是巴斯克芝士蛋糕，这个真的太好吃了，外焦里嫩，入口即化。需要准备奶油奶酪500g、细砂糖150g、鸡蛋3个...",
                crawlTime: "2024-03-18 18:45:28"
            },
            {
                id: "note_008",
                title: "减脂餐食谱分享 | 好吃不胖还营养",
                author: "健身达人",
                publishTime: "2024-03-10 12:20:15",
                likes: 16700,
                collects: 13400,
                commentCount: 2234,
                summary: "减肥期间也要好好吃饭！今天分享一周的减脂餐食谱，营养均衡又美味。周一早餐：燕麦粥+水煮蛋+苹果；午餐：鸡胸肉沙拉+糙米饭；晚餐：清蒸鱼+蔬菜...",
                crawlTime: "2024-03-18 18:45:31"
            }
        ],
        comments: {
            "note_007": [
                {
                    id: "comment_007_001",
                    user: "烘焙爱好者",
                    content: "巴斯克芝士蛋糕我做过，确实很简单！",
                    time: "2024-03-11 16:30:25",
                    likes: 456
                },
                {
                    id: "comment_007_002",
                    user: "甜品控",
                    content: "看起来好好吃，周末就试试！",
                    time: "2024-03-11 17:15:40",
                    likes: 289
                },
                {
                    id: "comment_007_003",
                    user: "烘焙新手",
                    content: "请问烤箱温度和时间是多少？",
                    time: "2024-03-11 18:20:15",
                    likes: 123
                }
            ],
            "note_008": [
                {
                    id: "comment_008_001",
                    user: "减肥中",
                    content: "太需要这个食谱了！正在减肥",
                    time: "2024-03-10 13:30:20",
                    likes: 234
                },
                {
                    id: "comment_008_002",
                    user: "健身小白",
                    content: "鸡胸肉怎么做才好吃？求教程",
                    time: "2024-03-10 14:15:35",
                    likes: 167
                }
            ]
        }
    }
};

function getNotesData(keyword) {
    const data = MOCK_DATA[keyword];
    if (!data) {
        return {
            notes: [],
            totalComments: 0
        };
    }
    
    const totalComments = Object.values(data.comments).reduce((sum, comments) => sum + comments.length, 0);
    
    return {
        notes: data.notes,
        comments: data.comments,
        totalComments: totalComments
    };
}
