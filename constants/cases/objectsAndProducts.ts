import type { Category } from '../../types';

export const objectsAndProducts: Category = {
  name: '사물 & 제품 디자인',
  cases: [
    {
      id: 'f1-obj-6',
      name: 'CASE 53: 다중 참조 이미지 생성',
      description: '여러 참조 이미지를 업로드하고 상세한 프롬프트를 작성하여 복잡한 장면을 생성합니다.',
      prompt: 'A model is posing and leaning against a pink bmw. She is wearing the following items, the scene is against a light grey background. The green alien is a keychain and it\'s attached to the pink handbag. The model also has a pink parrot on her shoulder. There is a pug sitting next to her wearing a pink collar and gold headphones.',
      imageUploads: 2,
      suggestionHint: '장면의 배경이나 모델의 포즈를 변경해보세요 (예: 해변 배경, 앉아있는 포즈)',
      author: '@MrDavids1',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-6-multi-reference-image-generationby-mrdavids1',
    },
    {
      id: 'f1-obj-17',
      name: 'CASE 54: 커스텀 대리석 조각상',
      description: '참고 이미지를 업로드하여 빛나는 대리석으로 만든 매우 상세한 조각상을 생성합니다.',
      prompt: 'A photorealistic image of an ultra-detailed sculpture of the subject in image made of shining marble. The sculpture should display smooth and reflective marble surface, emphasizing its luster and artistic craftsmanship. The design is elegant, highlighting the beauty and depth of marble. The lighting in the image should enhance the sculpture\'s contours and textures, creating a visually stunning and mesmerizing effect',
      imageUploads: 1,
      suggestionHint: '조각상의 재질을 다른 것으로 변경해보세요 (예: 청동, 나무, 얼음)',
      author: '@umesh_ai',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-17-custom-marble-sculptureby-umesh_ai',
    },
    {
      id: 'f1-obj-18',
      name: 'CASE 55: 재료로 요리하기',
      description: '다양한 식재료가 담긴 사진을 업로드하여 맛있는 점심 요리를 만들어 접시에 담아줍니다.',
      prompt: 'make me a delicious lunch with these ingredients, and put it on a plate , zoomed in view of the plate, remove the other plates and ingredients.',
      imageUploads: 1,
      suggestionHint: '다른 종류의 요리를 만들어달라고 요청하세요 (예: 아침 식사, 디저트)',
      author: '@Gdgtify',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-18-cook-based-on-ingredientsby-gdgtify',
    },
    {
      id: 'f1-obj-23',
      name: 'CASE 56: 다중 뷰 결과 생성',
      description: '참고 이미지를 업로드하여 앞, 뒤, 좌, 우, 위, 아래 뷰를 포함한 다중 뷰 이미지를 생성합니다.',
      prompt: 'Generate the Front, Rear, Left, Right, Top, Bottom views on white. Evenly spaced. Consistent subject. Isometric Perspective Equivalence.',
      imageUploads: 1,
      suggestionHint: '배경 색상을 변경하거나 특정 뷰만 요청하세요 (예: 검은색 배경, 앞모습과 옆모습만)',
      author: '@Error_HTTP_404',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-23-multi-view-result-generationby-error_http_404',
    },
    {
      id: 'f1-obj-30',
      name: 'CASE 57: 폭발적인 음식 사진',
      description: '제품 사진에 신선한 재료들이 폭발적으로 흩날리는 역동적인 장면을 연출하여 신선함과 영양가를 강조합니다.',
      prompt: 'Photograph this product in a dramatic modern scene accompanied by explosive outward dynamic arrangement of the key ingredients fresh and raw flying around the product signifying its freshness and nutritional value. promo ad shot, without text, product is emphasized, with the key brand colors as background.',
      imageUploads: 1,
      suggestionHint: '배경의 색상이나 폭발 효과의 스타일을 변경해보세요 (예: 파란색 배경, 물방울 효과)',
      author: '@icreatelife',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-30-explosive-foodby-icreatelife',
    },
    {
      id: 'f1-obj-41',
      name: 'CASE 58: 제품 패키징 생성',
      description: '제품 이미지와 패키징 참고 이미지를 업로드하여 제품 디자인을 캔에 적용하고, 미니멀한 디자인 배경에 배치합니다.',
      prompt: 'Apply the design from Image 1 to the can in Image 2, and place it in a minimalist design setting, professional photography',
      imageUploads: 2,
      suggestionHint: '패키징 형태를 다른 것으로 변경하거나 배경을 바꿔보세요 (예: 병, 상자, 자연 배경)',
      author: '@ZHO_ZHO_ZHO',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-41-product-packaging-generationby-zho_zho_zho',
    },
    {
      id: 'f1-obj-45',
      name: 'CASE 59: 레고 미니피규어',
      description: '인물 사진을 레고 미니피규어 포장 상자 스타일로 변환합니다.',
      prompt: 'Transform the person in the photo into a LEGO minifigure packaging box style, presented in isometric perspective. Label the box with the title "ZHOGUE". Inside the box, display the LEGO minifigure based on the person in the photo, along with their essential items (such as makeup, bags, or other items) as LEGO accessories. Beside the box, also display the actual LEGO minifigure itself, unpackaged, rendered in a realistic and vivid style.',
      imageUploads: 1,
      suggestionHint: '다른 스타일의 피규어로 변경을 요청하세요 (예: 플레이모빌, 심슨 스타일)',
      author: '@ZHO_ZHO_ZHO',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-45-lego-minifigureby-zho_zho_zho',
    },
    {
      id: 'f1-obj-46',
      name: 'CASE 60: 건담 모델 피규어',
      description: '인물 사진을 건담 모델 키트 포장 상자 스타일로 변환합니다.',
      prompt: 'Transform the person in the photo into a Gundam model kit packaging box style, presented in isometric perspective. Label the box with the title "ZHOGUE". Inside the box, display a Gundam-style mechanical version of the person from the photo, along with their essentials (such as makeup, bags, or other items) redesigned as futuristic mechanical accessories. The packaging should resemble real Gunpla boxes, including technical illustrations, instruction manual-style details, and sci-fi fonts. Beside the box, also display the actual Gundam-style mechanical figure itself, outside the packaging, rendered in a realistic and lifelike style, similar to official Bandai promotional renders.',
      imageUploads: 1,
      suggestionHint: '다른 로봇 애니메이션 스타일을 적용해보세요 (예: 마크로스, 에반게리온)',
      author: '@ZHO_ZHO_ZHO',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-46-gundam-model-figureby-zho_zho_zho',
    },
    {
      id: 'f1-obj-47',
      name: 'CASE 61: 하드웨어 분해도',
      description: 'DSLR 카메라의 모든 액세서리와 내부 구성 요소를 보여주는 분해도를 생성합니다.',
      prompt: 'Exploded view of a DSLR showing all its accessories and internal components such as lens, filter,  internal components, lens, sensor, screws, buttons, viewfinder, housing, and circuit board. Maintain red accents of the DSLR',
      imageUploads: 0,
      suggestionHint: '다른 전자기기의 분해도를 요청해보세요 (예: 스마트폰, 노트북, 게임 콘솔)',
      author: '@AIimagined',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-47-hardware-exploded-viewby-aiimagined',
    },
    {
      id: 'f1-obj-48',
      name: 'CASE 62: 음식 칼로리 주석',
      description: '음식 사진을 업로드하여 음식 이름, 칼로리 밀도, 대략적인 칼로리를 주석으로 표시합니다.',
      prompt: 'annotate this meal with names of food and calorie density and approximate calories',
      imageUploads: 1,
      suggestionHint: '칼로리 외에 다른 영양 정보를 추가해달라고 요청하세요 (예: 단백질, 지방, 탄수화물)',
      author: '@icreatelife',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-48-food-calorie-annotationby-icreatelife',
    },
    {
      id: 'f1-obj-53',
      name: 'CASE 63: 섬세하고 귀여운 제품 사진',
      description: '사람의 손가락 사이에 섬세하게 들려 있는 미니어처 제품의 고해상도 광고 사진을 생성합니다.',
      prompt: `A high-resolution advertising photograph of a realistic, miniature [PRODUCT] held delicately between a person's thumb and index finger.  clean and white background, studio lighting, soft shadows. The hand is well-groomed, natural skin tone, and positioned to highlight the product’s shape and details. The product appears extremely small but hyper-detailed and brand-accurate, centered in the frame with a shallow depth of field. Emulates luxury product photography and minimalist commercial style.`,
      imageUploads: 0,
      suggestionHint: '배경이나 조명 스타일을 변경해보세요 (예: 검은색 배경, 드라마틱한 조명)',
      author: '@azed_ai',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-53-delicate-cute-product-photoby-azed_ai',
    },
    {
      id: 'f1-obj-64',
      name: 'CASE 64: 장면 A6 접이식 카드',
      description: '열면 미니어처 정원과 분재 나무가 있는 3D 구형 작은 집이 완성되는 A6 접이식 카드를 그립니다.',
      prompt: 'Draw an A6 folding card: when opened, it reveals a complete 3D spherical tiny house with a miniature paper garden and a bonsai tree inside.',
      imageUploads: 1,
      suggestionHint: '카드 속 미니어처 장면을 다른 테마로 변경해보세요 (예: 우주, 수중 세계)',
      author: '@Gdgtify',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-64-scene-a6-folding-cardby-gdgtify',
    },
    {
      id: 'f1-obj-65',
      name: 'CASE 65: 체스 세트 디자인',
      description: '참고 이미지에서 영감을 받은 체스판과 3D 프린팅 가능한 체스 피스를 디자인합니다.',
      prompt: 'Draw a chessboard and a set of 3D-printable chess pieces inspired by this image.',
      imageUploads: 1,
      suggestionHint: '체스 피스의 재질이나 디자인 스타일을 변경해보세요 (예: 유리 재질, 미래적인 디자인)',
      author: '@Gdgtify',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-65-design-a-chess-setby-gdgtify',
    },
    {
      id: 'f1-obj-67',
      name: 'CASE 66: 주얼리 컬렉션 디자인',
      description: '참고 이미지를 5개의 주얼리 컬렉션으로 변환합니다.',
      prompt: 'Transform this image into a 5-piece jewelry collection.',
      imageUploads: 1,
      suggestionHint: '주얼리의 종류나 테마를 특정하여 요청하세요 (예: 반지, 귀걸이 / 바다 테마)',
      author: '@Gdgtify',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-67-jewelry-collection-designby-gdgtify',
    },
    {
      id: 'f1-obj-68',
      name: 'CASE 67: 상품 디자인',
      description: '캐릭터 이미지를 사용하여 티셔츠, 머그컵 등 다양한 상품을 디자인합니다.',
      prompt: 'Create merchandise using this character image.',
      imageUploads: 1,
      suggestionHint: '다른 종류의 상품을 요청해보세요 (예: 핸드폰 케이스, 에코백, 모자)',
      author: '@0xFramer',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#case-68-merchandise-designby-0xframer',
    },
    {
        id: 'f2-obj-97',
        name: 'CASE 68: 귀엽고 아늑한 니트 인형',
        description: '참고 이미지를 업로드하여 귀여운 꼬마 스타일의 손뜨개 인형을 생성합니다.',
        prompt: `A close-up, professionally composed photograph showcasing a hand-crocheted yarn doll gently cradled by two hands. The doll has a rounded shape, featuring the cute chibi image of the [upload image] character, with vivid contrasting colors and rich details. The hands holding the doll are natural and gentle, with clearly visible finger postures, and natural skin texture and light/shadow transitions, conveying a warm and realistic touch. The background is slightly blurred, depicting an indoor environment with a warm wooden tabletop and natural light streaming in from a window, creating a comfortable and intimate atmosphere. The overall image conveys a sense of exquisite craftsmanship and cherished warmth.`,
        imageUploads: 1,
        suggestionHint: '인형의 재질이나 배경을 변경해보세요 (예: 펠트 인형, 야외 정원 배경)',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-97',
    },
    {
        id: 'f2-obj-92',
        name: 'CASE 69: 3D 팝아웃 효과',
        description: '인물 사진을 이용해 스마트폰 화면에서 튀어나오는 듯한 강한 원근감의 3D 효과 이미지를 생성합니다.',
        prompt: `Hyperrealistic, top-down bird's-eye view shot, a beautiful Instagram model [Anne Hathaway / see reference image], with exquisite and beautiful makeup and fashionable styling, standing on the screen of a smartphone held up by someone. The image creates a strong perspective illusion. Emphasize the 3D effect of the girl standing out from the phone. She wears black-rimmed glasses, high-street fashion, and strikes a cute, playful pose. The phone screen is treated as a dark floor, like a small stage. The scene uses strong forced perspective to show the proportional difference between the hand, the phone, and the girl. The background is clean gray, using soft indoor light, shallow depth of field, and the overall style is surrealistic photorealistic compositing. Very strong perspective.`,
        imageUploads: 1,
        suggestionHint: '다른 인물이나 다른 기기에서 튀어나오는 효과를 요청하세요 (예: 태블릿, 책)',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-92',
    },
    {
        id: 'f2-obj-90',
        name: 'CASE 70: 브랜드 기계식 키캡',
        description: '브랜드 로고와 슬로건을 포함한 4개의 기계식 키보드 키캡 3D 렌더링 이미지를 생성합니다. 중괄호 안의 내용을 수정하세요.',
        prompt: `ultra-realistic 3D render of four mechanical keyboard keycaps in a tight 2x2 grid, all keys touching. View from an isometric angle. One key is transparent with the word “{just}” printed in {white}. The other three colors are: {black, purple, and white}. One key features the {Github} logo. The other two say "{fork}" and "{it}". Realistic plastic texture, rounded sculpted keycaps, soft shadows, clean light-gray background.`,
        imageUploads: 0,
        suggestionHint: '다른 브랜드 로고나 다른 색상 조합의 키캡을 요청해보세요.',
        author: '@egeberkina',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-90',
    },
    {
        id: 'f2-obj-89',
        name: 'CASE 71: 크롬 이모지 핀',
        description: '제품 카드에 부착된 금속 이모지 핀의 매우 상세한 3D 렌더링을 생성합니다. 중괄호 안의 내용을 수정하세요.',
        prompt: `highly detailed 3D render of a single metallic {👍} emoji pin attached to a vertical product card, ultra-glossy chrome finish, smooth rounded 3D icon, stylized futuristic design, soft reflections, clean shadows, paper card has a die-cut euro hole at the top center, bold title “{Awesome}” above the pin, fun tagline “{Smash that ⭐ if you like it!}” below, soft gray background, soft studio lighting, minimal aesthetic`,
        imageUploads: 0,
        suggestionHint: '다른 이모지나 다른 재질의 핀을 요청해보세요 (예: 금, 에나멜).',
        author: '@egeberkina',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-89',
    },
    {
        id: 'f2-obj-84',
        name: 'CASE 72: 동물 실리콘 손목 받침대',
        description: '이모지를 기반으로 한 귀여운 꼬마 스타일의 동물 실리콘 손목 받침대 제품 이미지를 생성합니다. 중괄호 안의 이모지를 수정하세요.',
        prompt: `Create an image of a cute chibi-style silicone wrist rest based on the {🐼} emoji. The wrist rest is made of soft, food-grade silicone with a skin-friendly matte surface. The interior is filled with slow-rebound foam. Designed in a personified cartoon style, the expression is lively, with both arms stretched out as if hugging the user’s wrist while lying on a desk. The overall shape is round, soft, and adorable, featuring the classic {🐼} color scheme. The design is comforting and cute, suitable for office use. The background is a solid white color with soft lighting. Rendered in a product photography style, the angle is either front-facing or at a 45-degree top-down view, showcasing high-definition details and emphasizing the silicone texture and comfort functionality.`,
        imageUploads: 0,
        suggestionHint: '다른 동물 모양의 손목 받침대를 요청해보세요 (예: 🐱, 🐶).',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-84',
    },
    {
        id: 'f2-obj-77',
        name: 'CASE 73: 수정 구슬 속 이야기 장면',
        description: '수정 구슬 안에 특정 이야기 장면이 담긴 3D 미니어처 세계를 표현합니다. 중괄호 안의 이야기 주제를 수정하세요.',
        prompt: `A delicate crystal ball rests quietly on a warm, softly lit tabletop by the window. The background is blurred and hazy, with warm-toned sunlight gently passing through the crystal ball, refracting specks of golden light that softly illuminate the dim surroundings.
Inside the crystal ball, a miniature three-dimensional world themed around {Chang’e Flying to the Moon} is naturally displayed — a finely detailed, dreamlike 3D scene. All characters and objects are rendered in adorable chibi style, exquisitely crafted and visually charming, with vivid emotional interactions between them.
The overall atmosphere is rich with East Asian fantasy elements, full of intricate details and a surreal magical realism texture. The entire scene feels poetic and dreamy, luxurious yet elegant, radiating a gentle, comforting glow — as if imbued with life through the warm play of light and shadow.`,
        imageUploads: 0,
        suggestionHint: '수정 구슬 안에 다른 이야기나 장면을 담아보세요 (예: 이상한 나라의 앨리스, 도시의 야경).',
        author: '@dotey',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-77',
    },
    {
        id: 'f2-obj-74',
        name: 'CASE 74: 로고 모양의 창의적인 책장',
        description: '특정 로고 모양에서 영감을 받은 현대적인 책장 사진을 생성합니다. 대괄호 안의 로고 설명을 수정하세요.',
        prompt: `Create a photograph of a modern bookshelf inspired by the shape of [LOGO]. The bookshelf features flowing, interconnected curves forming multiple sections of varying sizes. It is made of sleek matte black metal with wooden shelves inside the loops. Soft, warm LED lighting outlines the inner curves. The bookshelf is mounted on a neutral-toned wall and holds a mix of colorful books, small plants, and minimalistic art pieces. The overall vibe is creative, elegant, and slightly futuristic`,
        imageUploads: 0,
        suggestionHint: '다른 로고나 다른 가구 디자인을 요청해보세요 (예: 의자, 테이블).',
        author: '@umesh_ai',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-74',
    },
    {
        id: 'f2-obj-73',
        name: 'CASE 75: 귀여운 꼬마 열쇠고리',
        description: '업로드한 이미지를 기반으로 한 귀엽고 다채로운 꼬마 스타일 열쇠고리 사진을 생성합니다.',
        prompt: `A close-up photo of a cute, colorful keychain held by person's hand. The keychain features a chibi-style of the [attached image ]. The keychain is made of soft rubber with bold black outlines and attached to a small silver keyring, neutral background`,
        imageUploads: 1,
        suggestionHint: '열쇠고리의 재질이나 디자인 스타일을 변경해보세요 (예: 금속, 아크릴).',
        author: '@azed_ai',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-73',
    },
    {
        id: 'f2-obj-72',
        name: 'CASE 76: 금 펜던트 목걸이',
        description: '특정 이미지나 이모지가 새겨진 금 펜던트 목걸이의 사실적인 클로즈업 사진을 생성합니다.',
        prompt: `A photorealistic close-up of a gold pendant necklace held by female hand. The pendant features a bas-relief engraving of [image /emoji]. The pendant hangs from a polished gold chain. The background is softly blurred with neutral beige tones, and natural lighting, realistic skin tones, Product photography, 16:9 aspect ratio.`,
        imageUploads: 1,
        suggestionHint: '펜던트의 재질이나 모양을 변경해보세요 (예: 은, 하트 모양).',
        author: '@azed_ai',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-72',
    },
    {
        id: 'f2-obj-68',
        name: 'CASE 77: 미래적인 로고 트레이딩 카드',
        description: '특정 로고를 중심으로 한 미래적인 트레이딩 카드 이미지를 생성합니다. 로고, 색상 등 세부 정보를 수정하여 사용하세요.',
        prompt: `{
    "prompt": "A futuristic trading card with a dark, moody neon aesthetic and soft sci-fi lighting. The card features a semi-transparent, rounded rectangle with slightly muted glowing edges, appearing as if made of holographic glass. At the center is a large glowing logo of {{logo}}, with no additional text or label, illuminated with a smooth gradient of {{colors}}, but not overly bright. The reflections on the card surface should be subtle, with a slight glossy finish catching ambient light. The background is a dark carbon fiber texture or deep gradient with soft ambient glows bleeding into the edges. Add subtle light rays streaming down diagonally from the top, giving the scene a soft cinematic glow. Apply light motion blur to the edges and reflections to give the scene a sense of depth and energy, as if it's part of a high-end tech animation still. Below the card, include realistic floor reflections that mirror the neon edges and logo—slightly diffused for a grounded, futuristic look. Text elements are minimal and softly lit: top-left shows '{{ticker}}', top-right has a stylized signature, and the bottom displays '{{company_name}}' with a serial number '{{card_number}}', a revenue badge reading '{{revenue}}', and the year '{{year}}'. Typography should have a faint glow with slight blurring, and all elements should feel premium, elegant, and softly illuminated—like a high-end cyberpunk collectible card.",
    "style": {
        "lighting": "Neon glow, soft reflections",
        "font": "Modern sans-serif, clean and minimal",
        "layout": "Centered, structured like a digital collectible card",
        "materials": "Glass, holographic plastic, glowing metal edges"
    },
    "parameters": {
        "logo": "Tesla logo",
        "ticker": "TSLA",
        "company_name": "Tesla Inc.",
        "card_number": "#0006",
        "revenue": "$96.8B",
        "year": "2025",
        "colors": [
            "red",
            "white",
            "dark gray"
        ]
    },
    "medium": "3D render, high-resolution digital art",
    "size": "1080px by 1080px"
}`,
        imageUploads: 1,
        suggestionHint: '카드의 디자인 스타일을 변경해보세요 (예: 빈티지, 판타지 스타일).',
        author: '@hewarsaber',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-68',
    },
    {
        id: 'f2-obj-66',
        name: 'CASE 78: 창의적인 실크 우주',
        description: '특정 이모지를 부드러운 실크 질감의 3D 오브제로 변환합니다. 중괄호 안의 이모지를 수정하세요.',
        prompt: `Transform the {❄️} into a soft 3D object with a silk texture. The entire surface of the object is wrapped in smooth and flowing silk fabric, featuring surreal wrinkle details, soft highlights, and shadows. The object gently floats in the center of a clean light gray background, creating a light and elegant atmosphere. The overall style is surreal, tactile, and modern, conveying a sense of comfort and refined playfulness. Studio lighting, high-resolution rendering.`,
        imageUploads: 0,
        suggestionHint: '다른 이모지나 다른 질감을 적용해보세요 (예: 🎈, 벨벳 질감).',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-66',
    },
    {
        id: 'f2-obj-65',
        name: 'CASE 79: 초현실적인 수중 장면 아이스크림',
        description: '투명한 아이스크림 안에 작은 스쿠버 다이버와 물고기가 있는 초현실적인 수중 장면을 연출합니다.',
        prompt: `Tilt POV shot of a hand holding a surreal popsicle with a transparent blue exterior, revealing an underwater scene inside: a tiny scuba diver with tiny fish floating with bubbles, ocean waves crashing, and a green popsicle stick running through the center. The popsicle is melting slightly, with a wooden stick at the bottom, hand is holding it by the wooden stick, soft focus new york street background, premium product photography`,
        imageUploads: 0,
        suggestionHint: '아이스크림 속 장면을 다른 테마로 변경해보세요 (예: 숲 속, 우주).',
        author: '@madpencil_',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-65',
    },
    {
        id: 'f2-obj-64',
        name: 'CASE 80: 스팀펑크 기계 물고기',
        description: '놋쇠 몸체와 기어 장치가 보이는 스팀펑크 스타일의 기계 물고기를 생성합니다.',
        prompt: `A steampunk-style mechanical fish with a brass body and clearly visible gear mechanisms when in motion.
Its mechanical teeth can be slightly seen, neatly arranged and closed, with both upper and lower teeth visible. Each tooth is triangular in shape and made of diamond material.
The tail fin has a metal wire mesh structure, while other fins are made of semi-transparent amber-colored glass with some subtle bubbles inside.
The eyes are multi-faceted rubies, with clearly visible reflective shine.
The fish has "f-is-h" text clearly visible on its body, with all lowercase letters and careful attention to the hyphen placement.
The image is square, showing the entire fish in the center of the frame, with its head pointing to the right. There is adequate white space around the fish, with more space on the left and right sides. The background has subtle steampunk-style gear patterns.
The entire fish looks very cool. This is a high-definition image with extremely rich details and unique texture and aesthetics. The image should not be too dark.`,
        imageUploads: 0,
        suggestionHint: '다른 동물을 스팀펑크 스타일로 만들어보세요 (예: 새, 고양이).',
        author: '@f-is-h',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-64',
    },
    {
        id: 'f2-obj-63',
        name: 'CASE 81: 이모지 크림 아이스크림',
        description: '특정 이모지를 크림이 흐르는 맛있는 아이스크림 바로 변환합니다. 대괄호 안의 이모지를 수정하세요.',
        prompt: `Generate an image: Transform the [🍓] into a creamy ice cream bar, with cream flowing in curved swirls on top, making it look delicious and tempting. The ice cream is floating at a 45-degree angle in mid-air, rendered in a cute chibi-style 3D aesthetic, set against a solid color background with a unified color palette.`,
        imageUploads: 0,
        suggestionHint: '다른 이모지를 아이스크림으로 만들어보세요 (예: 🥑, 🍑).',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-63',
    },
    {
        id: 'f2-obj-62',
        name: 'CASE 82: 카와이 에나멜 핀',
        description: '업로드한 이미지를 반짝이는 금속 윤곽선과 생생한 에나멜로 채워진 귀여운 에나멜 핀으로 변환합니다.',
        prompt: `Turn the subject in the attached image into a kawaii enamel pin. Use glossy metal outlines and vibrant enamel fill. No extra added features. Square mockup format. White background.`,
        imageUploads: 1,
        suggestionHint: '핀의 금속 색상을 변경해보세요 (예: 은색, 로즈골드).',
        author: '@gnrlyxyz',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-62',
    },
    {
        id: 'f2-obj-60',
        name: 'CASE 83: 이모지 터프팅 러그',
        description: '특정 이모지 모양의 다채로운 핸드메이드 터프팅 러그 이미지를 생성합니다. 대괄호 안의 이모지를 수정하세요.',
        prompt: `Create an image of a colorful, hand-tufted rug in the shape of 🦖 emoji, placed on a simple floor background. The rug has a bold, playful design with soft, fluffy texture and thick yarn details. Shot from above, in natural daylight, with a slightly quirky, DIY aesthetic. Vibrant colors, cartoonish outlines, and tactile, cozy material—similar to handmade tufted art rugs.`,
        imageUploads: 0,
        suggestionHint: '다른 이모지 모양의 러그를 요청해보세요 (예: 🍕, 🦄).',
        author: '@gizakdag',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-60',
    },
    {
        id: 'f2-obj-56',
        name: 'CASE 84: 미니어처 3D 건물',
        description: '특정 브랜드의 제품 모양을 한 기발한 미니어처 3D 카페 건물을 디자인합니다.',
        prompt: `3D chibi-style miniature design of a whimsical Starbucks café, shaped like an oversized takeaway coffee cup complete with a lid and straw. The building has two floors, with large glass windows that clearly reveal a cozy and refined interior: wooden furniture, warm lighting, and busy baristas at work. On the street, cute little figurines are strolling or sitting, surrounded by benches, street lamps, and potted plants, creating a charming corner of the city. The overall aesthetic follows a detailed and realistic miniature cityscape style, with soft lighting that evokes a relaxing afternoon atmosphere.`,
        imageUploads: 0,
        suggestionHint: '다른 브랜드나 제품 모양의 건물을 디자인해보세요 (예: 애플, 아이폰 모양).',
        author: '@dotey',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-56',
    },
    {
        id: 'f2-obj-55',
        name: 'CASE 85: 귀여운 식물 화분',
        description: '특정 동물이나 사물 모양의 귀여운 세라믹 화분에 다양한 다육식물이 담겨 있는 고품질 사진을 생성합니다.',
        prompt: `A high-quality photo of a cute ceramic [object/animal]-shaped planter with a glossy finish, filled with a variety of vibrant succulents and greenery including a spiky Haworthia, a rosette-shaped Echeveria, and delicate white flowers. The planter has a friendly face and sits on a soft, neutral background with diffused natural lighting, showcasing fine textures and color contrast in a clean, minimalistic composition`,
        imageUploads: 0,
        suggestionHint: '화분 모양이나 담긴 식물의 종류를 변경해보세요 (예: 고양이 모양, 선인장).',
        author: '@azed_ai',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-55',
    },
    {
        id: 'f2-obj-53',
        name: 'CASE 86: 이모지 공기주입 쿠션',
        description: '특정 이모지를 부드럽고 푹신한 공기주입식 쿠션으로 디자인한 고해상도 3D 렌더링을 생성합니다.',
        prompt: `Create a high-resolution 3D render of [🥹] designed as an inflatable, puffy object. The shape should appear soft, rounded, and air-filled — like a plush balloon or blow-up toy. Use a smooth, matte texture with subtle fabric creases and stitching to emphasize the inflatable look. The form should be slightly irregular and squishy, with gentle shadows and soft lighting that highlight volume and realism. Place it on a clean, minimal background (light gray or pale blue), and maintain a playful, sculptural aesthetic.`,
        imageUploads: 0,
        suggestionHint: '다른 이모지를 쿠션으로 만들어보세요 (예: 🤔, 🥳).',
        author: '@gizakdag',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-53',
    },
    {
        id: 'f2-obj-52',
        name: 'CASE 87: 종이 공예 스타일 이모지 아이콘',
        description: '특정 이모지를 다채로운 종이로 만든 수공예 스타일 아이콘으로 생성합니다. 대괄호 안의 이모지를 수정하세요.',
        prompt: `A paper craft-style "🔥" floating on a pure white background. The emoji is handcrafted from colorful cut paper with visible textures, creases, and layered shapes. It casts a soft drop shadow beneath, giving a sense of lightness and depth. The design is minimal, playful, and clean — centered in the frame with lots of negative space. Use soft studio lighting to highlight the paper texture and edges.`,
        imageUploads: 0,
        suggestionHint: '다른 이모지를 종이 공예 스타일로 만들어보세요 (예: ❄️, 💖).',
        author: '@egeberkina',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-52',
    },
    {
        id: 'f2-obj-47',
        name: 'CASE 88: ESC 키캡 미니어처 디오라마',
        description: '반투명한 기계식 키보드 ESC 키캡 안에 미니어처 컴퓨터 작업 공간이 있는 초현실적인 3D 렌더링을 생성합니다.',
        prompt: `A hyper-realistic isometric 3D render of a miniature computer setup inside a translucent mechanical keyboard keycap, specifically placed on the ESC key of a real matte-finished mechanical keyboard. Inside the keycap, a tiny figure sits in a modern ergonomic chair, wearing a cozy textured hoodie, working at a glowing ultra-realistic computer screen. The environment is packed with lifelike miniature tech accessories: real-material desk lamps, monitors with reflections, tiny speaker grills, tangled cables, and ceramic mugs. The base of the scene is made of soil, rocks, and moss, with photorealistic textures and imperfections. The lighting inside the cap mimics natural morning sun, casting soft shadows and warm tones, while the outside has cold ambient reflections from the surrounding keyboard. The word “ESC” is subtly etched onto the top of the translucent keycap with a faint frosted glass effect — just barely visible depending on the angle. The surrounding keyboard keys like F1, Q, Shift, and CTRL are crisp, textured, and photorealistically lit. Shot as if taken with a high-end mobile phone camera, with shallow depth of field, perfect white balance, and cinematic detail.`,
        imageUploads: 0,
        suggestionHint: '키캡 안의 미니어처 공간을 다른 테마로 바꿔보세요 (예: 침실, 정원).',
        author: '@egeberkina',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-47',
    },
    {
        id: 'f2-obj-46',
        name: 'CASE 89: 행복 캡슐 제작',
        description: '브랜드 로고와 커피 원두가 담긴 "즉효성 행복 캡슐" 광고 이미지를 생성합니다.',
        prompt: `Title (large text): Fast-Acting Happiness Capsule
A capsule pill with a green top in Starbucks green and a transparent bottom, printed with the Starbucks logo. Inside the capsule are numerous coffee beans.
Description (small text): Take when feeling sad or down. Three times a day, two capsules per dose.
Buy button: Same color as the capsule.
Below the button, display the price: $9.
Please follow medical advice and purchase as needed.`,
        imageUploads: 0,
        suggestionHint: '다른 브랜드나 제품으로 행복 캡슐을 만들어보세요 (예: 코카콜라).',
        author: '@ZHO_ZHO_ZHO',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-46',
    },
    {
        id: 'f2-obj-37',
        name: 'CASE 90: 파스텔 톤 3D 광고',
        description: '브랜드 제품을 부드러운 점토 질감의 3D 카툰 스타일 조각품으로 표현한 미니멀한 광고 이미지를 생성합니다.',
        prompt: `a soft 3D cartoon-style sculpture of [brand product], made of smooth clay-like textures and vibrant pastel colors, placed in a minimalist isometric scene that complements the product’s nature, clean composition, gentle lighting, subtle shadows, with the product’s logo and a 3-word slogan displayed clearly below`,
        imageUploads: 0,
        suggestionHint: '다른 질감이나 스타일로 광고를 만들어보세요 (예: 금속 질감, 사실적인 스타일).',
        author: '@aziz4ai',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-37',
    },
    {
        id: 'f2-obj-35',
        name: 'CASE 91: 푹신한 잭오랜턴',
        description: '단순한 벡터 아이콘을 부드럽고 푹신한 3D 오브제로 변환합니다. 대괄호 안의 이모지를 수정하세요.',
        prompt: `Transform a simple flat vector icon of [🎃] into a soft, 3D fluffy object. The shape is fully covered in fur, with hyperrealistic hair texture and soft shadows. The object is centered on a clean, light gray background and floats gently in space. The style is surreal, tactile, and modern, evoking a sense of comfort and playfulness. Studio lighting, high-resolution render.`,
        imageUploads: 0,
        suggestionHint: '다른 아이콘을 푹신한 3D 오브제로 만들어보세요 (예: 👻, ⭐️).',
        author: 'gizakdag',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-35',
    },
    {
        id: 'f2-obj-25',
        name: 'CASE 92: 미니멀리스트 3D 일러스트',
        description: 'JSON 프로필을 사용하여 미니멀한 3D 스타일의 화장실 일러스트를 생성합니다.',
        prompt: `Generate a toilet with the following JSON profile:
{
  "art_style_profile": {
    "style_name": "Minimalist 3D Illustration",
    "visual_elements": {
      "shape_language": "Rounded edges, smooth and soft forms with simplified geometry",
      "colors": {
        "primary_palette": ["Soft beige, light gray, warm orange"],
        "accent_colors": ["Warm orange for focal elements"],
        "shading": "Soft gradients with smooth transitions, avoiding harsh shadows or highlights"
      },
      "lighting": {
        "type": "Soft, diffused lighting",
        "source_direction": "Above and slightly to the right",
        "shadow_style": "Subtle and diffused, no sharp or high-contrast shadows"
      },
      "materials": {
        "surface_texture": "Matte, smooth surfaces with subtle shading",
        "reflectivity": "Low to none, avoiding glossiness"
      },
      "composition": {
        "object_presentation": "Single, central object displayed in isolation with ample negative space",
        "perspective": "Slightly angled, giving a three-dimensional feel without extreme depth",
        "background": "Solid, muted color that complements the object without distraction"
      },
      "typography": {
        "font_style": "Minimalistic, sans-serif",
        "text_placement": "Bottom-left corner with small, subtle text",
        "color": "Gray, low-contrast against the background"
      },
      "rendering_style": {
        "technique": "3D render with simplified, low-poly aesthetics",
        "detail_level": "Medium detail, focusing on form and color over texture or intricacy"
      }
    },
    "purpose": "To create clean, aesthetically pleasing visuals that emphasize simplicity, approachability, and modernity."
  }
}`,
        imageUploads: 0,
        suggestionHint: 'JSON 프로필을 수정하여 다른 스타일의 일러스트를 생성해보세요 (예: 색상, 조명 변경).',
        author: '@0xdlk',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-25',
    },
    {
        id: 'f1-obj-89',
        name: 'CASE 93: 푹신한 잭오랜턴',
        description: '단순한 벡터 아이콘을 부드럽고 푹신한 3D 오브제로 변환합니다. 대괄호 안의 이모지를 수정하세요.',
        prompt: `Transform a simple flat vector icon of [🎃] into a soft, 3D fluffy object. The shape is fully covered in fur, with hyperrealistic hair texture and soft shadows. The object is centered on a clean, light gray background and floats gently in space. The style is surreal, tactile, and modern, evoking a sense of comfort and playfulness. Studio lighting, high-resolution render.`,
        imageUploads: 0,
        suggestionHint: '다른 아이콘을 푹신한 3D 오브제로 만들어보세요 (예: 👻, ⭐️).',
        author: 'gizakdag',
        href: 'https://github.com/JimmyLv/awesome-nano-banana#cases-35',
    },
    {
      id: 'case-73',
      name: 'CASE 94: 햄버거 재료 제거',
      description: '햄버거 이미지에서 모든 재료를 제거하고 위아래 빵만 남깁니다.',
      prompt: 'Remove all the ingredients from the burger and keep only the top and bottom buns. Leave a gap between them, keeping the same spacing as if the fillings were still inside.',
      imageUploads: 1,
      suggestionHint: '재료를 제거하는 대신 다른 재료로 바꿔보세요 (예: 패티를 치킨으로).',
      author: '@bind_lux, @jeanlucaslima',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-73-remove-burger-ingredients-by-bind_lux-case-provided-by-jeanlucaslima',
    },
    {
      id: 'case-78',
      name: 'CASE 95: 먹다 남은 음식 복원',
      description: '먹다 남은 음식을 원래의 온전한 상태로 복원합니다. 대괄호 안의 음식 이름을 수정하세요.',
      prompt: 'Restore this half-eaten [XX] back to its original uneaten state.',
      imageUploads: 1,
      suggestionHint: '음식 외에 다른 손상된 사물을 복원하도록 요청해보세요.',
      author: '@googlejapan',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-78-restore-partially-eaten-food-by-googlejapan',
    },
    {
      id: 'case-80',
      name: 'CASE 96: 모델 단면도',
      description: '자동차의 단면도를 만들어 한쪽은 외관, 다른 쪽은 내부 엔진과 좌석을 보여줍니다.',
      prompt: 'Create a cutaway visualization of this car, show exterior intact on one side, and interior engine + seats exposed on the other side. Keep proportions accurate and details realistic.',
      imageUploads: 1,
      suggestionHint: '다른 사물의 단면도를 요청해보세요 (예: 건물, 비행기).',
      author: '@old_pgmrs_will',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-80-model-cross-section-by-old_pgmrs_will',
    },
    {
      id: 'case-82',
      name: 'CASE 97: 상품 진열대',
      description: '일러스트를 피규어 같은 상품으로 만들어 편의점 진열대에 전시된 모습을 생성합니다.',
      prompt: `Remove the background from this illustration and turn it into merchandise like figurines.

Image: Photorealistic

Location:
The shelves of a fictional convenience store that doesn't exist in Japan. The cute, pop atmosphere is complemented by neatly arranged merchandise featuring the illustration. The store's interior is dreamily bright and special, creating a special space that excites fans.

Characters:
These merchandise are displayed on the shelves.

Merchandise Lineup:
Two large, approximately 50cm-long figures in the center of the screen (for a striking display)
Acrylic stands (deformed versions of the original artwork)
Chibi figures (deformed versions of the original artwork)
Dakimakura pillows (large prints for a striking presence)
Jigsaw puzzles (visual art of the characters)
Stationery (notebooks, pens, clear files, etc., deformed versions of the original artwork)
Cardboards (deformed versions of the original artwork)
Plush toys (deformed versions of the original artwork)

Display:
The merchandise are neatly arranged on the shelves, maintaining the atmosphere of a convenience store while still filling the space with love for the characters. They're arranged in a way that teenage female fans can't help but want to pick them up.

Overall tone:
A dreamlike merchandise sales space. Cuteness and pop are at the forefront, and despite being a convenience store, it's presented as a "holy land for fan activities."

Resolution: 4K, 4000px: 3000px`,
      imageUploads: 1,
      suggestionHint: '진열 장소를 다른 곳으로 변경해보세요 (예: 백화점, 박물관).',
      author: '@tokyo_Valentine',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-82-merchandise-display-shelf-by-tokyo_valentine',
    },
    {
      id: 'case-83',
      name: 'CASE 98: 코믹 컨벤션 부스',
      description: '일러스트를 기반으로 코믹마켓의 상품 부스를 생성합니다.',
      prompt: `Erase the background and replace the characters with the following:

Cosplayers and Character Goods

Character/Motif:
Character goods based on the illustration

Hairstyle, Eyes, and Appearance:
(Focus on merchandise, not the character itself.)

Main Character: A cosplayer is holding a figurine in the center of the screen.

Location:
Comic Market (a doujinshi sales event).
A spacious booth is filled with merchandise lined up on tables and shelves. The atmosphere is filled with excitement and anticipation.

Merchandise Lineup:
• A large, approximately 100cm figure is displayed in the center of the booth, creating an eye-catching display.
• The character is displayed on an 80-inch LCD panel.
• Acrylic Stands
• Chibi Figures (Deformed)
• Body Pillows (Large, Full-Length Character Print)
• Jigsaw Puzzles (Using Character Artwork)
• Stationery (Notebooks, Pens, Clear Files, etc.)
• Desk Pads
• Plush Toys (Deformed)

Exhibition/Display:
• Goods neatly arranged throughout the booth, creating a unified look.
• Utilizing desks and shelves reminiscent of doujinshi sales events, the layout encourages fans to pick up items.
• With the energy of the visitors as a backdrop, the venue is presented as a special "fan sanctuary."

Overall Tone:
A dreamlike sales space.
While emphasizing cuteness and pop, the space evokes the unique enthusiasm of doujin events and the feeling of a "sanctuary for fan activities."
Swarms of people.

Image Quality:
Photorealistic, 4K (4000px x 3000px)`,
      imageUploads: 1,
      suggestionHint: '부스의 테마나 판매하는 상품의 종류를 변경해보세요.',
      author: '@tokyo_Valentine',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-83-comic-convention-booth-by-tokyo_valentine',
    },
    {
      id: 'case-89',
      name: 'CASE 99: 미니어처 상점',
      description: '특정 브랜드와 제품을 테마로 한 작은 디오라마 상점을 생성합니다. 대괄호 안의 내용을 수정하세요.',
      prompt: 'Tiny diorama shop for [BRAND]. Roof made of oversized [PRODUCT], big [BRAND] logo sign above the window, vendor handing a [PRODUCT] to a customer, ground covered with many [PRODUCT]. Hand-made polymer-clay look, studio macro photo, soft light, shallow depth of field, vertical 3:4',
      imageUploads: 0,
      suggestionHint: '다른 브랜드의 미니어처 상점을 요청해보세요.',
      author: '@NanoBanana_labs',
      href: 'https://github.com/PicoTrex/Awesome-Nano-Banana-images/blob/main/README_en.md#example-89-miniature-store-by-nanobanana_labs',
    },
  ],
};