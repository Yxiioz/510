let bgImg;
let page1Img;
let unit1Img; // 新增廚房（單元1）的背景圖片變數
let currentPage = 0; // 0: 主頁面, 1: 下一頁

// 測驗題庫資料
let quizData = [
  { q: "煮製3公升的四季春青茶，需使用69克茶葉、冰塊80克、\n水溫91°c、悶製9分鐘、醒茶30分鐘。", opts: ["◎ (正確)", "X (錯誤)"], ans: 0 },
  { q: "蜜製完成的珍珠保存時間為1.5小時，波霸為2小時。", opts: ["◎ (正確)", "X (錯誤)"], ans: 0 },
  { q: "煮1.5杯珍珠，數據為：水4000cc、珍珠750克、糖水250克、\n時間為煮5分鐘、悶5分鐘、蜜15分鐘。", opts: ["◎ (正確)", "X (錯誤)"], ans: 1 },
  { q: "打一壺奶霜需要使用白細砂100克，保存期限為3天。", opts: ["◎ (正確)", "X (錯誤)"], ans: 0 },
  { q: "糖水剛煮好不需降溫可立即使用。", opts: ["◎ (正確)", "X (錯誤)"], ans: 1 },
  { q: "煮5升茉莉綠茶加入 180克冰塊，會降溫至90°c。", opts: ["◎ (正確)", "X (錯誤)"], ans: 1 },
  { q: "茶桶的茶垢應清洗乾淨，攪拌棒、濾網也不應有茶垢。", opts: ["◎ (正確)", "X (錯誤)"], ans: 0 },
  { q: "錫蘭紅茶是屬於哪一種發酵程度的茶？", opts: ["① 未發酵", "② 全發酵", "③ 半發酵", "④ 中度發酵"], ans: 1 },
  { q: "11:15 開始蜜的波霸幾點可以販售？", opts: ["① 11:35", "② 11:30", "③ 11:25", "④ 11:20"], ans: 1 },
  { q: "煮2杯波霸的數據和時間為何？", opts: ["① 水5公升/波霸1000克/煮25分、悶40分、蜜15分", "② 水5公升/波霸1000克/煮25分、悶50分、蜜15分", "③ 水6公升/波霸1000克/煮25分、悶40分、蜜15分", "④ 水6公升/波霸1000克/煮25分、悶50分、蜜15分"], ans: 1 }
];
let currentQuizIndex = 0;
let quizScore = 0;
let quizState = 0; // 0: 準備開始, 1: 測驗中, 2: 測驗結束

function preload() {
  // 請將 '主頁面.png' 替換為你實際的圖片檔名與路徑
  bgImg = loadImage('主頁面.png');
  // 載入頁面1的圖片
  page1Img = loadImage('頁面1.png');
  // 載入廚房（單元1）的圖片
  unit1Img = loadImage('單元1.png');
}

function setup() {
  // 將畫布大小設定為當前視窗的寬高
  createCanvas(windowWidth, windowHeight); 
  // 根據螢幕像素密度設定畫布，可大幅提升高解析度螢幕(如手機、Mac)的顯示清晰度
  pixelDensity(displayDensity());
  // 提升瀏覽器針對圖片縮放時的平滑運算品質
  drawingContext.imageSmoothingEnabled = true;
  drawingContext.imageSmoothingQuality = 'high';
}

function draw() {
  cursor(ARROW); // 預設鼠標為箭頭，當碰到按鈕時再變成手指

  if (currentPage === 0) {
    drawHomePage();
  } else if (currentPage === 1) {
    drawNextPage();
  } else if (currentPage === 2) {
    // 進入廚房的專屬頁面
    drawKitchenPage();
  } else if (currentPage >= 3 && currentPage <= 7) {
    // 陣列對應 currentPage 3~7 的頁面標題 (5~7 是廚房裡的另外三個小單元)
    let titles = ["", "", "", "助吧", "泡茶", "01.1 各式物品介紹", "01.2 煮茶與煮料", "01.3 清潔"];
    let imgs = [null, null, null, null, null, null, null, null];
    drawSubPage(titles[currentPage], imgs[currentPage]);
  } else if (currentPage === 8) {
    // 進入 01.4 測驗單元
    drawQuizPage();
  }
}

function drawHomePage() {
  // 1. 使用自訂函式繪製背景圖片，確保畫質與比例
  drawBackground(bgImg);

  // 設定進入鍵（按鈕）的參數
  let btnX = width - 90; // 將按鈕移至右側
  let btnY = height - 60; // 將按鈕移至下方
  let btnW = 120;
  let btnH = 40;

  // 判斷是否滑鼠懸停
  let isHover = mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 &&
                mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2;

  push();
  rectMode(CENTER);
  if (isHover) {
    fill(255, 255, 255, 255); // 懸停時全白
    cursor(HAND);             // 改變滑鼠游標
    stroke(150, 180, 255);    // 淡淡的藍色邊框
    strokeWeight(2);
  } else {
    fill(255, 255, 255, 200); 
    noStroke();
  }
  rect(btnX, btnY, btnW, btnH, 20); // 增加圓角 (20) 讓按鈕更圓潤

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD); // 字體加粗
  textSize(20);
  text("進入", btnX, btnY);
  pop();
}

function drawNextPage() {
  // 這裡是下一頁的畫面
  drawBackground(page1Img);

  // 為了讓感應區精準貼合背景圖片，這裡使用圖片縮放後的座標來計算
  let imgScale = Math.max(width / page1Img.width, height / page1Img.height);
  let imgW = page1Img.width * imgScale;
  let imgH = page1Img.height * imgScale;
  let offsetX = (width - imgW) / 2;
  let offsetY = (height - imgH) / 2;

  // 3 個長條按鈕的參數 (可調整比例來對齊背景)
  let barW = imgW * 0.67; // 寬度涵蓋 01 到最右邊的圖示
  let barH = imgH * 0.11; // 長條的高度
  let barX = offsetX + imgW * 0.385; // 長條的中心 X 座標 (稍微向左對齊)
  let row1Y = offsetY + imgH * 0.415; // 廚房長條的中心 Y 座標 (微調)
  let row2Y = offsetY + imgH * 0.565; // 助吧長條的中心 Y 座標 (微調)
  let row3Y = offsetY + imgH * 0.715; // 泡茶長條的中心 Y 座標 (微調)

  let isHit = function(x, y) {
    return mouseX > x - barW / 2 && mouseX < x + barW / 2 &&
           mouseY > y - barH / 2 && mouseY < y + barH / 2;
  };

  push(); // 儲存目前的繪圖設定
  rectMode(CENTER);
  noStroke();

  // 平時透明(0)隱形不遮擋背景，滑鼠移過去時才顯示(80)反白提示
  if (isHit(barX, row1Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(barX, row1Y, barW, barH, 15);

  if (isHit(barX, row2Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(barX, row2Y, barW, barH, 15);

  if (isHit(barX, row3Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(barX, row3Y, barW, barH, 15);
  pop(); // 恢復原來的繪圖設定，避免影響下方的返回鍵

  // 設定返回鍵（按鈕）的參數
  let backBtnX = 90; // 將返回鍵放在左下方
  let backBtnY = height - 60;
  let backBtnW = 120;
  let backBtnH = 40;

  let isHoverBack = mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
                    mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2;

  push();
  rectMode(CENTER);
  if (isHoverBack) {
    fill(255, 255, 255, 255);
    cursor(HAND);
    stroke(150, 180, 255);
    strokeWeight(2);
  } else {
    fill(255, 255, 255, 200); 
    noStroke();
  }
  rect(backBtnX, backBtnY, backBtnW, backBtnH, 20);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(20);
  text("返回", backBtnX, backBtnY);
  pop();
}

// 廚房（單元1）的專屬頁面
function drawKitchenPage() {
  drawBackground(unit1Img);

  // 計算圖片縮放後的座標，確保點擊範圍與畫面一致
  let imgScale = Math.max(width / unit1Img.width, height / unit1Img.height);
  let imgW = unit1Img.width * imgScale;
  let imgH = unit1Img.height * imgScale;
  let offsetX = (width - imgW) / 2;
  let offsetY = (height - imgH) / 2;

  // 4 個方塊按鈕的參數 (可微調比例來對齊背景)
  let boxW = imgW * 0.33; // 方塊寬度
  let boxH = imgH * 0.28; // 方塊高度
  let col1X = offsetX + imgW * 0.215; // 左邊行的中心 X 座標
  let col2X = offsetX + imgW * 0.555; // 右邊行的中心 X 座標
  let row1Y = offsetY + imgH * 0.41;  // 上面列的中心 Y 座標
  let row2Y = offsetY + imgH * 0.74;  // 下面列的中心 Y 座標

  let isHit = function(x, y) {
    return mouseX > x - boxW / 2 && mouseX < x + boxW / 2 &&
           mouseY > y - boxH / 2 && mouseY < y + boxH / 2;
  };

  push(); 
  rectMode(CENTER);
  noStroke();

  // 判斷四個方塊，平時透明(0)，滑鼠移過去時顯示反白提示(80)
  if (isHit(col1X, row1Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(col1X, row1Y, boxW, boxH, 15); // 01.1 各式物品介紹

  if (isHit(col2X, row1Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(col2X, row1Y, boxW, boxH, 15); // 01.2 煮茶與煮料

  if (isHit(col1X, row2Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(col1X, row2Y, boxW, boxH, 15); // 01.3 清潔

  if (isHit(col2X, row2Y)) { fill(255, 255, 255, 80); cursor(HAND); } else { fill(255, 255, 255, 0); }
  rect(col2X, row2Y, boxW, boxH, 15); // 01.4 測驗
  pop(); 

  // 設定返回鍵（按鈕）的參數
  let backBtnX = 90; let backBtnY = height - 60; let backBtnW = 120; let backBtnH = 40;
  let isHoverBack = mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
                    mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2;

  push();
  rectMode(CENTER);
  if (isHoverBack) { fill(255, 255, 255, 255); cursor(HAND); stroke(150, 180, 255); strokeWeight(2); } 
  else { fill(255, 255, 255, 200); noStroke(); }
  rect(backBtnX, backBtnY, backBtnW, backBtnH, 20);
  fill(0); noStroke(); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(20); text("返回", backBtnX, backBtnY);
  pop();
}

// 各個按鈕點入後的子頁面共用模板
function drawSubPage(title, img) {
  if (img) {
    // 如果有專屬圖片，就繪製圖片背景
    drawBackground(img);
  } else {
    // 沒有圖片的話，顯示純色背景與預設文字
    background(240, 248, 255);
    fill(0);
    textAlign(CENTER, CENTER);
    textSize(40);
    text("這裡是 " + title + " 的頁面", width / 2, height / 2);
  }

  // 設定返回鍵（按鈕）的參數
  let backBtnX = 90; 
  let backBtnY = height - 60;
  let backBtnW = 120;
  let backBtnH = 40;

  let isHoverBack = mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
                    mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2;

  push();
  rectMode(CENTER);
  if (isHoverBack) {
    fill(255, 255, 255, 255);
    cursor(HAND);
    stroke(150, 180, 255);
    strokeWeight(2);
  } else {
    fill(255, 255, 255, 200); 
    noStroke();
  }
  rect(backBtnX, backBtnY, backBtnW, backBtnH, 20);

  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(20);
  text("返回選單", backBtnX, backBtnY);
  pop();
}

// 測驗專屬畫面
function drawQuizPage() {
  background(250, 220, 50); // 替換成主頁面風格的 50嵐黃色

  if (quizState === 0) {
    fill(25, 75, 150); // 50嵐藍色
    textAlign(CENTER, CENTER); textSize(40); textStyle(BOLD);
    text("第一單元測驗", width / 2, height * 0.3);

    let btnX = width / 2; let btnY = height * 0.6; let btnW = 200; let btnH = 60;
    let isHover = mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 && mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2;
    push(); rectMode(CENTER);
    if (isHover) { fill(25, 75, 150); cursor(HAND); stroke(25, 75, 150); strokeWeight(3); }
    else { fill(255); stroke(25, 75, 150); strokeWeight(3); }
    rect(btnX, btnY, btnW, btnH, 30);
    if (isHover) { fill(255); } else { fill(25, 75, 150); }
    noStroke(); textSize(24); text("開始測驗", btnX, btnY);
    pop();
  } else if (quizState === 1) {
    if (showFeedback && millis() - feedbackTime > 1500) { // 停留 1.5 秒
      showFeedback = false;
      currentQuizIndex++;
      if (currentQuizIndex >= quizData.length) {
        quizState = 2; // 進入結算畫面
      }
    }

    if (currentQuizIndex < quizData.length) {
      let qData = quizData[currentQuizIndex];

      fill(25, 75, 150, 200); textAlign(CENTER, CENTER); textSize(20); textStyle(NORMAL);
      text(`第 ${currentQuizIndex + 1} / ${quizData.length} 題`, width / 2, height * 0.15);

      fill(25, 75, 150); textSize(26); textStyle(BOLD);
      text(qData.q, width / 2, height * 0.25);

      for (let i = 0; i < qData.opts.length; i++) {
        let optW = min(width * 0.85, 800);
        let optH = 60;
        let optX = width / 2;
        let optY = height * 0.45 + i * 80;
        let isHover = !showFeedback && mouseX > optX - optW / 2 && mouseX < optX + optW / 2 && mouseY > optY - optH / 2 && mouseY < optY + optH / 2;

        push(); rectMode(CENTER);
        if (isHover) { fill(25, 75, 150); cursor(HAND); stroke(25, 75, 150); strokeWeight(3); }
        else { fill(255); stroke(25, 75, 150); strokeWeight(3); }

        // 作答後的選項標示
        if (showFeedback && userAnswers[currentQuizIndex] === i) {
          if (lastAnswerCorrect) { fill(50, 180, 80); stroke(50, 180, 80); } // 綠色
          else { fill(220, 60, 60); stroke(220, 60, 60); } // 紅色
        }
        rect(optX, optY, optW, optH, 15);

        if (isHover || (showFeedback && userAnswers[currentQuizIndex] === i)) { fill(255); } 
        else { fill(25, 75, 150); }
        noStroke(); textAlign(CENTER, CENTER); textSize(20); textStyle(NORMAL);
        text(qData.opts[i], optX, optY);
        pop();
      }

      // 顯示答對或答錯的大提示框
      if (showFeedback) {
        push(); fill(255, 255, 255, 220); rectMode(CORNER); rect(0, 0, width, height); // 半透明白底
        textAlign(CENTER, CENTER);
        if (lastAnswerCorrect) {
          fill(50, 180, 80); textStyle(BOLD); textSize(60); text("答對了！", width/2, height/2);
        } else {
          fill(220, 60, 60); textStyle(BOLD); textSize(60); text("答錯了！", width/2, height/2 - 30);
          fill(25, 75, 150); textSize(26); text("正確答案為：\n" + qData.opts[qData.ans], width/2, height/2 + 50);
        }
        pop();
      }
    }
  } else if (quizState === 2) {
    fill(25, 75, 150); textAlign(CENTER, CENTER); textSize(40); textStyle(BOLD);
    text("測驗結束！", width / 2, height * 0.15);
    textSize(30);
    text(`你的總分：${quizScore} / ${quizData.length * 10} 分`, width / 2, height * 0.25);

    textSize(22); text("作答檢討 (將滑鼠移至題號查看正確答案)", width / 2, height * 0.4);

    let hoveredQuestion = -1;
    let circleSpacing = min(55, width / 11);
    let startX = width / 2 - (quizData.length - 1) * circleSpacing / 2;

    // 繪製對錯題號燈號
    for (let i = 0; i < quizData.length; i++) {
      let cx = startX + i * circleSpacing; let cy = height * 0.52;
      let isCorrect = (userAnswers[i] === quizData[i].ans);
      let d = dist(mouseX, mouseY, cx, cy);
      
      if (d < 20) { hoveredQuestion = i; cursor(HAND); strokeWeight(3); stroke(25, 75, 150); } 
      else { strokeWeight(2); stroke(255); }
      
      fill(isCorrect ? color(50, 180, 80) : color(220, 60, 60)); circle(cx, cy, 40);
      fill(255); noStroke(); textSize(18); textStyle(BOLD); text(i + 1, cx, cy);
    }

    // 若滑鼠移到某題號上，顯示題目與答案
    if (hoveredQuestion !== -1) {
      let q = quizData[hoveredQuestion];
      fill(25, 75, 150); textSize(20); textStyle(BOLD);
      let correctAnsText = q.opts[q.ans];
      text(`第 ${hoveredQuestion + 1} 題：\n${q.q}\n\n正確答案：${correctAnsText}`, width / 2, height * 0.72);
    }

    let btnX = width / 2; let btnY = height * 0.9; let btnW = 200; let btnH = 60;
    let isHover = mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 && mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2;
    push(); rectMode(CENTER);
    if (isHover) { fill(25, 75, 150); cursor(HAND); stroke(25, 75, 150); strokeWeight(3); }
    else { fill(255); stroke(25, 75, 150); strokeWeight(3); }
    rect(btnX, btnY, btnW, btnH, 30);
    if (isHover) { fill(255); } else { fill(25, 75, 150); }
    noStroke(); textSize(24); textStyle(BOLD); text("重新測驗", btnX, btnY);
    pop();
  }

  // 測驗專屬返回鍵
  let backBtnX = 90; let backBtnY = height - 60; let backBtnW = 120; let backBtnH = 40;
  let isHoverBack = mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 && mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2;
  push(); rectMode(CENTER);
  if (isHoverBack) { fill(25, 75, 150); cursor(HAND); stroke(25, 75, 150); strokeWeight(2); } 
  else { fill(255); stroke(25, 75, 150); strokeWeight(2); }
  rect(backBtnX, backBtnY, backBtnW, backBtnH, 20);
  if (isHoverBack) { fill(255); } else { fill(25, 75, 150); }
  noStroke(); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(20); text("返回", backBtnX, backBtnY);
  pop();
}

function mousePressed() {
  if (currentPage === 0) {
    let btnX = width - 90;
    let btnY = height - 60;
    let btnW = 120;
    let btnH = 40;

    // 檢查滑鼠點擊位置是否在按鈕的範圍內
    if (mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 &&
        mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2) {
      currentPage = 1; // 切換狀態到下一頁
    }
  } else if (currentPage === 1) {
    let backBtnX = 90;
    let backBtnY = height - 60;
    let backBtnW = 120;
    let backBtnH = 40;

    // 檢查滑鼠點擊位置是否在返回鍵的範圍內
    if (mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
        mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2) {
      currentPage = 0; // 切換狀態回到主頁面
    }

    // 計算圖片縮放後的座標，確保點擊範圍與畫面一致
    let imgScale = Math.max(width / page1Img.width, height / page1Img.height);
    let imgW = page1Img.width * imgScale;
    let imgH = page1Img.height * imgScale;
    let offsetX = (width - imgW) / 2;
    let offsetY = (height - imgH) / 2;

    let barW = imgW * 0.67; 
    let barH = imgH * 0.11; 
    let barX = offsetX + imgW * 0.385; 
    let row1Y = offsetY + imgH * 0.415; 
    let row2Y = offsetY + imgH * 0.565; 
    let row3Y = offsetY + imgH * 0.715; 

    // 內部檢查滑鼠點擊座標是否在方塊內的檢查函式
    let isHit = function(x, y) {
      return mouseX > x - barW / 2 && mouseX < x + barW / 2 &&
             mouseY > y - barH / 2 && mouseY < y + barH / 2;
    };

    if (isHit(barX, row1Y)) { currentPage = 2; }       // 進入廚房
    else if (isHit(barX, row2Y)) { currentPage = 3; }  // 進入助吧
    else if (isHit(barX, row3Y)) { currentPage = 4; }  // 進入泡茶

  } else if (currentPage === 2) {
    // 廚房單元的點擊判斷
    let backBtnX = 90; let backBtnY = height - 60;
    let backBtnW = 120; let backBtnH = 40;
    if (mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
        mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2) {
      currentPage = 1; // 返回上一頁(主選單)
    }

    // 判斷 4 個方塊的點擊
    let imgScale = Math.max(width / unit1Img.width, height / unit1Img.height);
    let imgW = unit1Img.width * imgScale;
    let imgH = unit1Img.height * imgScale;
    let offsetX = (width - imgW) / 2;
    let offsetY = (height - imgH) / 2;
    let boxW = imgW * 0.33; let boxH = imgH * 0.28; 
    let col1X = offsetX + imgW * 0.215; let col2X = offsetX + imgW * 0.555; 
    let row1Y = offsetY + imgH * 0.41;  let row2Y = offsetY + imgH * 0.74;  

    let isHit = function(x, y) {
      return mouseX > x - boxW / 2 && mouseX < x + boxW / 2 &&
             mouseY > y - boxH / 2 && mouseY < y + boxH / 2;
    };

    if (isHit(col1X, row1Y)) { currentPage = 5; }      // 01.1 物品介紹
    else if (isHit(col2X, row1Y)) { currentPage = 6; } // 01.2 煮茶與煮料
    else if (isHit(col1X, row2Y)) { currentPage = 7; } // 01.3 清潔
    else if (isHit(col2X, row2Y)) { currentPage = 8; } // 01.4 測驗

  } else if (currentPage >= 3 && currentPage <= 7) {
    let backBtnX = 90; let backBtnY = height - 60; let backBtnW = 120; let backBtnH = 40;
    if (mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 &&
        mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2) {
      if (currentPage >= 5 && currentPage <= 7) {
        currentPage = 2; // 從廚房的子單元返回「廚房主頁」
      } else {
        currentPage = 1; // 從助吧、泡茶返回「進入頁面1」
      }
    }
  } else if (currentPage === 8) {
    // 1. 測驗頁的返回鍵點擊判斷
    let backBtnX = 90; let backBtnY = height - 60; let backBtnW = 120; let backBtnH = 40;
    if (mouseX > backBtnX - backBtnW / 2 && mouseX < backBtnX + backBtnW / 2 && mouseY > backBtnY - backBtnH / 2 && mouseY < backBtnY + backBtnH / 2) {
      currentPage = 2; // 回到廚房主頁
      return; // 終止後面的判斷
    }

    // 2. 測驗系統的點擊判斷
    if (quizState === 0) {
      let btnX = width / 2; let btnY = height * 0.6; let btnW = 200; let btnH = 60;
      if (mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 && mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2) {
        quizState = 1; currentQuizIndex = 0; quizScore = 0; userAnswers = []; showFeedback = false;
      }
    } else if (quizState === 1) {
      if (!showFeedback) { // 如果正在顯示答對/答錯提示，暫停選項點擊功能
        let qData = quizData[currentQuizIndex];
        for (let i = 0; i < qData.opts.length; i++) {
          let optW = min(width * 0.85, 800);
          let optH = 60;
          let optX = width / 2;
          let optY = height * 0.45 + i * 80;
          if (mouseX > optX - optW / 2 && mouseX < optX + optW / 2 && mouseY > optY - optH / 2 && mouseY < optY + optH / 2) {
            userAnswers[currentQuizIndex] = i; // 記錄作答
            lastAnswerCorrect = (i === qData.ans); // 判斷是否正確
            if (lastAnswerCorrect) {
              quizScore += 10; // 答對加 10 分
            }
            showFeedback = true; // 開啟提示畫面
            feedbackTime = millis(); // 記錄當下時間，用來倒數
            break;
          }
        }
      }
    } else if (quizState === 2) {
      let btnX = width / 2; let btnY = height * 0.65; let btnW = 200; let btnH = 60;
      if (mouseX > btnX - btnW / 2 && mouseX < btnX + btnW / 2 && mouseY > btnY - btnH / 2 && mouseY < btnY + btnH / 2) {
        quizState = 1; currentQuizIndex = 0; quizScore = 0; userAnswers = []; showFeedback = false; // 重新測驗
      }
    }
  }
}

// 繪製背景圖片的函式，確保圖片保持比例不變形，藉此提升畫質體驗
function drawBackground(img) {
  // 計算圖片要縮放的比例，確保能保持比例且填滿整個畫布
  let scale = Math.max(width / img.width, height / img.height);
  // 寬高不強制四捨五入，交由瀏覽器平滑演算，避免圖片比例微小失真造成模糊
  let newWidth = img.width * scale;
  let newHeight = img.height * scale;
  let x = Math.round((width - newWidth) / 2); // 僅針對座標置中取整數即可
  let y = Math.round((height - newHeight) / 2);
  
  image(img, x, y, newWidth, newHeight);
}

// 當視窗大小改變時，自動重新調整畫布大小
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
