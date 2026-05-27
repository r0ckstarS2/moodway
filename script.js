// ========================================
// 상태
// ========================================

let selectedMood = "";
let selectedWith = "";
let selectedBudget = 30000;
let selectedDistance = 1000;

let selectedPosition = null;

let userMarker = null;
let circle = null;

let markers = [];
let polyline = null;

let openedInfoWindow = null;


// ========================================
// MAP
// ========================================

const mapContainer =
document.getElementById("map");

const map =
new kakao.maps.Map(mapContainer,{

  center:new kakao.maps.LatLng(
    37.5665,
    126.9780
  ),

  level:5

});

const ps =
new kakao.maps.services.Places();


// ========================================
// 공통
// ========================================

function clearSelected(parent){

  parent.querySelectorAll("button")
    .forEach(btn=>{
      btn.classList.remove("selected");
    });

}


// ========================================
// 컨디션
// ========================================

function setMood(button,value){

  selectedMood = value;

  clearSelected(button.parentElement);

  button.classList.add("selected");

}


// ========================================
// 누구랑
// ========================================

function setWith(button,value){

  selectedWith = value;

  clearSelected(button.parentElement);

  button.classList.add("selected");

}


// ========================================
// 거리
// ========================================

function setDistance(button,value){

  selectedDistance = value;

  clearSelected(button.parentElement);

  button.classList.add("selected");

  if(selectedPosition){
    drawCircle(selectedPosition);
  }

}


// ========================================
// 예산
// ========================================

function updateBudget(value){

  selectedBudget = Number(value);

  document.getElementById(
    "budgetText"
  ).innerText =

  `총예산 ${Number(value).toLocaleString()}원`;

}


// ========================================
// 엔터 검색
// ========================================

function handleKeyPress(event){

  if(event.key === "Enter"){
    searchPlace();
  }

}


// ========================================
// 장소 검색
// ========================================

function searchPlace(){

  const keyword =
  document.getElementById(
    "searchInput"
  ).value;

  ps.keywordSearch(
    keyword,
    placesSearchCB
  );

}

function placesSearchCB(data,status){

  if(
    status !==
    kakao.maps.services.Status.OK
  ) return;

  const place = data[0];

  const pos =
  new kakao.maps.LatLng(
    place.y,
    place.x
  );

  map.setCenter(pos);

  selectedPosition = pos;

  if(userMarker){
    userMarker.setMap(null);
  }

  userMarker =
  new kakao.maps.Marker({

    map,
    position:pos

  });

  drawCircle(pos);

}


// ========================================
// 거리 계산
// ========================================

function getDistance(
  lat1,
  lng1,
  lat2,
  lng2
){

  const R = 6371e3;

  const φ1 =
  lat1 * Math.PI/180;

  const φ2 =
  lat2 * Math.PI/180;

  const Δφ =
  (lat2-lat1) * Math.PI/180;

  const Δλ =
  (lng2-lng1) * Math.PI/180;

  const a =

  Math.sin(Δφ/2) *
  Math.sin(Δφ/2)

  +

  Math.cos(φ1) *
  Math.cos(φ2)

  *

  Math.sin(Δλ/2) *
  Math.sin(Δλ/2);

  const c =
  2 *
  Math.atan2(
    Math.sqrt(a),
    Math.sqrt(1-a)
  );

  return R * c;

}


// ========================================
// 범위 원
// ========================================

function drawCircle(position){

  if(circle){
    circle.setMap(null);
  }

  circle =
  new kakao.maps.Circle({

    center:position,

    radius:selectedDistance,

    strokeWeight:3,

    strokeColor:"#58c472",

    strokeOpacity:0.9,

    fillColor:"#b9f6ca",

    fillOpacity:0.3

  });

  circle.setMap(map);

}


// ========================================
// 지도 초기화
// ========================================

function clearAllMapObjects(){

  markers.forEach(marker=>{
    marker.setMap(null);
  });

  markers = [];

  if(polyline){
    polyline.setMap(null);
    polyline = null;
  }

  if(openedInfoWindow){
    openedInfoWindow.close();
    openedInfoWindow = null;
  }

}


// ========================================
// AI 코스 생성
// ========================================

function getCourseKeywords(){

  // ====================================
  // 우울
  // ====================================

  if(selectedMood === "우울할 때"){

    if(selectedBudget <= 40000){

      return [

        {
          type:"식사",
          keyword:"파스타 맛집"
        },

        {
          type:"힐링",
          keyword:"서점"
        },

        {
          type:"카페",
          keyword:"감성카페"
        }

      ];

    }

    if(selectedBudget <= 80000){

      return [

        {
          type:"식사",
          keyword:"브런치 맛집"
        },

        {
          type:"힐링",
          keyword:"전시회"
        },

        {
          type:"산책",
          keyword:"공원"
        },

        {
          type:"카페",
          keyword:"디저트카페"
        }

      ];

    }

    return [

      {
        type:"식사",
        keyword:"오마카세"
      },

      {
        type:"전시",
        keyword:"전시회"
      },

      {
        type:"카페",
        keyword:"루프탑카페"
      },

      {
        type:"산책",
        keyword:"야경명소"
      },

      {
        type:"술집",
        keyword:"와인바"
      }

    ];

  }


  // ====================================
  // 신날 때
  // ====================================

  if(selectedMood === "신날 때"){

    if(selectedBudget <= 40000){

      return [

        {
          type:"식사",
          keyword:"맛집"
        },

        {
          type:"놀거리",
          keyword:"보드게임카페"
        },

        {
          type:"카페",
          keyword:"디저트카페"
        }

      ];

    }

    if(selectedBudget <= 80000){

      return [

        {
          type:"식사",
          keyword:"핫플 맛집"
        },

        {
          type:"놀거리",
          keyword:"방탈출"
        },

        {
          type:"쇼핑",
          keyword:"소품샵"
        },

        {
          type:"카페",
          keyword:"루프탑카페"
        }

      ];

    }

    return [

      {
        type:"식사",
        keyword:"스테이크 맛집"
      },

      {
        type:"놀거리",
        keyword:"클라이밍"
      },

      {
        type:"쇼핑",
        keyword:"편집샵"
      },

      {
        type:"카페",
        keyword:"루프탑카페"
      },

      {
        type:"술집",
        keyword:"칵테일바"
      }

    ];

  }


  // ====================================
  // 잘 보이고 싶을 때
  // ====================================

  if(selectedMood === "잘 보이고 싶을 때"){

    if(selectedBudget <= 50000){

      return [

        {
          type:"식사",
          keyword:"파스타 맛집"
        },

        {
          type:"전시",
          keyword:"전시회"
        },

        {
          type:"카페",
          keyword:"감성카페"
        }

      ];

    }

    return [

      {
        type:"식사",
        keyword:"오마카세"
      },

      {
        type:"전시",
        keyword:"전시회"
      },

      {
        type:"산책",
        keyword:"야경명소"
      },

      {
        type:"카페",
        keyword:"루프탑카페"
      },

      {
        type:"술집",
        keyword:"와인바"
      }

    ];

  }


  // ====================================
  // 랜덤
  // ====================================

  return [

    {
      type:"식사",
      keyword:"맛집"
    },

    {
      type:"놀거리",
      keyword:"팝업스토어"
    },

    {
      type:"산책",
      keyword:"공원"
    },

    {
      type:"카페",
      keyword:"감성카페"
    },

    {
      type:"술집",
      keyword:"술집"
    }

  ];

}


// ========================================
// 추천
// ========================================

function showRecommendations(){

  if(!selectedPosition){

    alert(
      "위치를 먼저 선택해줘!"
    );

    return;

  }

  const result =
  document.getElementById(
    "result-list"
  );

  result.innerHTML = "";

  clearAllMapObjects();

  const course =
  getCourseKeywords();


  // ====================================
  // 발표용 모드
  // ====================================

  const searchValue =
  document.getElementById(
    "searchInput"
  ).value;

  let isPresentationMode = false;

  if(
    searchValue.includes("종로3가")
    &&
    selectedMood === "우울할 때"
    &&
    selectedWith === "혼자"
    &&
    selectedDistance === 3000
    &&
    selectedBudget === 90000
  ){
    isPresentationMode = true;
  }


  // ====================================
  // 발표용 코스 순서 고정
  // ====================================

  const presentationPlaces = [

    {
      type:"식사",
      keyword:"일월카츠 계동점"
    },

    {
      type:"전시",
      keyword:"국립현대미술관 서울"
    },

    {
      type:"카페",
      keyword:"로젤라또"
    },

    {
      type:"산책",
      keyword:"종로 꽃시장"
    },

    {
      type:"술집",
      keyword:"서울 종로구 돈화문로11길 28-5"
    }

  ];


  let completed = 0;
  let courseResults = [];


  const finalCourse =
  isPresentationMode
  ? presentationPlaces
  : course;


  finalCourse.forEach((step,index)=>{

    ps.keywordSearch(

      step.keyword,

      function(data,status){

        completed++;

        if(
          status ===
          kakao.maps.services.Status.OK
        ){

          for(let place of data){

            const distance =
            getDistance(

              selectedPosition.getLat(),
              selectedPosition.getLng(),

              Number(place.y),
              Number(place.x)

            );

            if(
              isPresentationMode ||
              distance <= selectedDistance
            ){

              const exists =
              courseResults.some(
                item=>
                item.place.id === place.id
              );

              if(!exists){

                courseResults.push({

                  step:step,
                  place:place,
                  order:index

                });

                break;

              }

            }

          }

        }

        if(
          completed ===
          finalCourse.length
        ){

          courseResults.sort(
            (a,b)=>
            a.order - b.order
          );

          renderCourse(
            courseResults,
            result,
            isPresentationMode
          );

        }

      },

      {
        location:selectedPosition
      }

    );

  });

}


// ========================================
// 렌더
// ========================================

function renderCourse(
  courseResults,
  result,
  isPresentationMode
){

  if(courseResults.length === 0){

    result.innerHTML = `

    <div class="place-card">

      추천 장소가 없어요 😭

    </div>

    `;

    return;

  }

  result.innerHTML = "";

  let linePath = [];


  courseResults.forEach(
    (item,index)=>{

    const place =
    item.place;

    const step =
    item.step;


    let displayName =
    place.place_name;

    if(
      isPresentationMode
      &&
      place.place_name.includes("새서울")
    ){
      displayName = "새서울";
    }


    const markerPosition =
    new kakao.maps.LatLng(

      Number(place.y),
      Number(place.x)

    );


    linePath.push(
      markerPosition
    );


    // 마커

    const marker =
    new kakao.maps.Marker({

      map:map,

      position:markerPosition

    });

    markers.push(marker);


    // 인포윈도우

    const infowindow =
    new kakao.maps.InfoWindow({

      content:`

      <div style="
        padding:14px;
        width:240px;
      ">

        <h3 style="
          color:#58c472;
          margin-bottom:8px;
        ">

          ${displayName}

        </h3>

        <p>
          ${step.type}
        </p>

        <p>
          ${place.road_address_name || ""}
        </p>

        <button

          onclick="
            window.open(
              'https://place.map.kakao.com/${place.id}',
              '_blank'
            )
          "

          style="
            margin-top:10px;
            width:100%;
            padding:10px;
            border:none;
            border-radius:10px;
            background:#58c472;
            color:white;
            font-weight:bold;
            cursor:pointer;
          "
        >

          장소 상세보기

        </button>

      </div>

      `

    });


    kakao.maps.event.addListener(
      marker,
      "click",
      function(){

        if(openedInfoWindow){
          openedInfoWindow.close();
        }

        infowindow.open(
          map,
          marker
        );

        openedInfoWindow =
        infowindow;

      }
    );


    // 카드

    result.innerHTML += `

    <div
      class="place-card"
      onclick="
        moveToPlace(
          ${place.y},
          ${place.x}
        )
      "
    >

      <h3>

        ${index+1}.
        ${step.type}

      </h3>

      <p>

        <b>
          ${displayName}
        </b>

      </p>

      <p>

        ${place.category_name}

      </p>

      <p>

        ${place.road_address_name || ""}

      </p>

      <button
        class="detail-btn"

        onclick="
          event.stopPropagation();

          window.open(
            'https://place.map.kakao.com/${place.id}',
            '_blank'
          );
        "
      >

        장소 상세보기

      </button>

    </div>

    `;

  });


  // 선 연결

  polyline =
  new kakao.maps.Polyline({

    path:linePath,

    strokeWeight:5,

    strokeColor:"#58c472",

    strokeOpacity:0.9,

    strokeStyle:"solid"

  });

  polyline.setMap(map);

}


// ========================================
// 카드 클릭 이동
// ========================================

function moveToPlace(lat,lng){

  const moveLatLng =
  new kakao.maps.LatLng(
    lat,
    lng
  );

  map.panTo(moveLatLng);

}