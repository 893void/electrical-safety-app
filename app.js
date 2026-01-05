// Equipment data with images
const equipmentData = {
    "pas_ugs": {
        "id": "pas_ugs",
        "name": "PAS/UGS",
        "fullName": "高圧気中負荷開閉器/地中線用負荷開閉器",
        "category": "区分開閉器",
        "image": "images/pas.png",
        "fieldReality": "架空引込なら電柱のてっぺんにある箱（PAS）、地中引込ならキャビネット内にあるゴツイ開閉器（UGS）。紐（SOG制御装置からの信号）で繋がっとる命綱や。",
        "systemLogic": "これは「責任の境界線」や。もしこれがなかったら、構内で地絡（漏電）事故が起きたとき、電力会社の配電用変電所の遮断器まで飛んでまう。つまり、一需要家のミスで地域一帯を停電させる「波及事故」という大惨事になるんや。「自分の不始末は自分の敷地内で始末つける」、これが大人のマナーってもんやろ。",
        "legalEvidence": {
            "regulations": ["電技解釈 第14条（過電流保護）", "電技解釈 第15条（地絡保護）"],
            "essence": "事故点の極限化。事故範囲を最小限に抑えることこそが、公共の安全や。"
        },
        "caution2026": {
            "title": "工作物石綿事前調査義務化",
            "description": "2026年1月より、工作物（電気設備含む）の解体・改修時に石綿（アスベスト）の事前調査が義務化される。古いPASやUGSを更新する際、パッキンや絶縁材に石綿が含まれてへんか、調査報告が必要になる可能性がある。「ただ交換するだけ」では済まんようになるで。"
        }
    },
    "vct": {
        "id": "vct",
        "name": "VCT",
        "fullName": "電力需給用計器用変成器",
        "category": "取引用計測器",
        "image": "images/vct.png",
        "fieldReality": "キュービクル内や電柱上にある、電力会社の封印がされた箱。絶対に開けたらあかん「聖域」や。",
        "systemLogic": "高電圧（6,600V）と大電流を、電力量計（WhM）が読める低い値（110V/5A等）に変換する装置や。もしこれがなかったら、6,600Vを直接メーターに突っ込むことになって、メーターが爆発するか、そもそも検針できへん。電気代が請求できん＝タダ乗りやなんて、そんな甘い話あるかいな。",
        "legalEvidence": {
            "regulations": ["電技解釈 第21条（高圧機械器具の施設）"],
            "essence": "計量法に基づく適正な取引と、高圧充電部の隔離による安全確保や。"
        },
        "caution2026": {
            "title": "PCB含有機器の確認",
            "description": "PCB（ポリ塩化ビフェニル）含有機器の処分期限は過ぎつつあるが、古いVCTの更新時には絶縁油の確認が依然として重要や。"
        }
    },
    "ds": {
        "id": "ds",
        "name": "DS",
        "fullName": "断路器",
        "category": "メンテナンス用カット",
        "image": "images/vcb.png",
        "fieldReality": "ナイフスイッチのような形状。LBSやVCBの一次側におることが多い。",
        "systemLogic": "これは「電源からの完全な切り離しを目視確認する」ためのもんや。もしこれがなかったら、点検中に誤って電気が流れてきたとき、逃げ場がない。ただし、負荷電流（電気が流れてる状態）で切ったらアークが飛んで大火傷や。「絶対に生で切るな」、これは鉄則やで。",
        "legalEvidence": {
            "regulations": ["電技解釈 第23条（アークを生じる器具の施設）"],
            "essence": "アークによる火災防止と、作業者の安全確保のための「確実な開路」や。"
        },
        "caution2026": {
            "title": "操作手順の遵守",
            "description": "基本的な注意事項やが、負荷電流が流れている状態での開閉は絶対禁止。VCBやLBSで負荷を切ってからDSを操作すること。2026年以降も変わらん鉄則や。"
        }
    },
    "lbs_pf": {
        "id": "lbs_pf",
        "name": "LBS+PF",
        "fullName": "高圧交流負荷開閉器＋電力ヒューズ",
        "category": "変圧器のガードマン",
        "image": "images/vcb.png",
        "fieldReality": "変圧器の直前にあるスイッチとヒューズのセット。300kVA以下の変圧器一次側によくおる。",
        "systemLogic": "負荷電流の開閉と、短絡事故時の遮断を担う。もしこれがなかったら、変圧器内部でショートしたとき、変圧器が燃え尽きるまで電流が流れ続ける。PF（ヒューズ）は「身を挺して回路を守る」最後の砦や。切れたら交換せな復旧せん、潔い部品やな。",
        "legalEvidence": {
            "regulations": ["電技解釈 第14条（過電流からの保護対策）"],
            "essence": "機器の焼損防止と火災の未然防止。"
        },
        "caution2026": {
            "title": "工作物石綿事前調査",
            "description": "古いLBSのアークシュート（消弧室）には石綿が使われている可能性がある。更新工事の際は要注意や。"
        }
    },
    "vcb": {
        "id": "vcb",
        "name": "VCB",
        "fullName": "真空遮断器",
        "category": "システムの司令塔",
        "image": "images/vcb.png",
        "fieldReality": "キュービクルの主遮断装置として鎮座する黒い箱。「バコン！」という大きな動作音が特徴。",
        "systemLogic": "過電流も地絡も、負荷電流も全て遮断できる最強のスイッチや。もしこれがなかったら、大規模な設備事故が発生した際、電流を遮断できずに設備全体が全焼する。OCR（過電流継電器）やGRと連携して、異常を検知したら即座に回路を断つ。仕事が早いやつや。",
        "legalEvidence": {
            "regulations": ["電技解釈 第14条（過電流遮断）", "電技解釈 第15条（地絡遮断）"],
            "essence": "高速遮断による事故拡大の防止。"
        },
        "caution2026": {
            "title": "キュービクル改修時のスペース確保",
            "description": "VCB自体は堅牢やけど、更新時にはキュービクル全体の改修が伴うことが多い。後述する変圧器の大型化と合わせて、スペース確保が課題になるで。"
        }
    },
    "tr": {
        "id": "tr",
        "name": "TR",
        "fullName": "変圧器",
        "category": "システムの心臓",
        "image": "images/tr.png",
        "fieldReality": "フィン（放熱板）がついた、キュービクル内で一番重くて場所を取るやつ。",
        "systemLogic": "6,600Vを使いやすい100Vや200Vに変換する。これがなかったら、工場もオフィスもただの暗闇、あるいは全機器が高電圧で即死や。",
        "legalEvidence": {
            "regulations": ["電技解釈 第16条（機械器具等の電路の絶縁性能）", "電技解釈 第24条（混触防止板付きB種接地工事）"],
            "essence": "高圧と低圧の混触による、利用者側の感電・火災防止。"
        },
        "caution2026": {
            "title": "🚨 トップランナー変圧器 第三次判断基準【最重要】",
            "description": "2026年度（令和8年度）から新しい省エネ基準が適用される。新基準の変圧器は「デカくて重い」傾向がある。既設のスペースに入らん可能性、搬入経路や床の耐荷重が足りんかもしれん、納期も遅れる可能性が高い。更新提案するなら「サイズ確認」と「早めの発注」、これ絶対やで。「入ると思ってました」はプロの台詞ちゃうからな。"
        }
    },
    "sc_sr": {
        "id": "sc_sr",
        "name": "SC/SR",
        "fullName": "高圧進相コンデンサ/直列リアクトル",
        "category": "力率改善と質",
        "image": "images/sc_sr.png",
        "fieldReality": "LBSの二次側にいる缶詰みたいなやつ（SC）と、その手前のコイル（SR）。",
        "systemLogic": "力率（電気の効率）を良くして電気代を下げる（SC）。その際の突入電流や高調波でSCが燃えんように守る（SR）。もしこれがなかったら、無効電力が垂れ流しで電気代が高つくし、電圧降下で機器の調子も悪なる。SRなしでSCだけつけると、高調波で火を噴くこともあるからセット運用が基本や。",
        "legalEvidence": {
            "regulations": ["電技解釈 第43条（調相設備の保護装置）"],
            "essence": "系統の電力品質維持と、機器の過熱焼損防止。"
        },
        "caution2026": {
            "title": "高調波環境の変化",
            "description": "インバータ機器やLED照明の増加により、高調波環境は悪化傾向。SR（直列リアクトル）なしでのSC運用は危険度が増している。既設設備の見直しも検討すべきや。"
        }
    },
    "la": {
        "id": "la",
        "name": "LA",
        "fullName": "避雷器",
        "category": "雷の用心棒",
        "image": "images/la.png",
        "fieldReality": "引込口付近にある、碍子のような見た目のやつ。A種接地が必須。",
        "systemLogic": "雷サージ（異常高電圧）が侵入したとき、大地に電気を逃がして機器を守る。もしこれがなかったら、落雷一発でVCBもTRも絶縁破壊してオシャカや。自分を犠牲にしてでもシステムを守る、漢気のあるやつや。",
        "legalEvidence": {
            "regulations": ["電技解釈 第37条（避雷器の施設）", "電技解釈 第49条"],
            "essence": "異常電圧による波及事故防止と設備保護。"
        },
        "caution2026": {
            "title": "接地抵抗の確認",
            "description": "LAはA種接地（10Ω以下）が必須。経年劣化で接地抵抗が上昇していないか、定期的な測定と記録が重要。2026年以降も変わらん基本や。"
        }
    },
    "zct": {
        "id": "zct",
        "name": "ZCT",
        "fullName": "零相変流器",
        "category": "漏電のセンサー",
        "image": "images/vct.png",
        "fieldReality": "ケーブルを束ねて通しているドーナツ型の変流器。",
        "systemLogic": "行きと帰りの電流の差（＝漏電）を見張っとる。もしこれがなかったら、地絡事故が起きても誰も気づかず、感電事故や火災、そして波及事故に直結する。",
        "legalEvidence": {
            "regulations": ["電技解釈 第15条（地絡遮断装置の施設）"],
            "essence": "地絡の早期検出による感電・火災防止。"
        },
        "caution2026": {
            "title": "ケーブル貫通状態の確認",
            "description": "ZCTは全相を一括で貫通させる必要がある。ケーブル更新や増設時に貫通順序を間違えると、正常に機能せん。施工時の確認を徹底すること。"
        }
    },
    "gr": {
        "id": "gr",
        "name": "GR",
        "fullName": "地絡継電器",
        "category": "漏電の司令塔",
        "image": "images/vct.png",
        "fieldReality": "ZCTとセットで設置される箱。PASの中に入ってたり、盤面に付いてたりする。",
        "systemLogic": "ZCTからの微弱な信号を受け取って、「これは事故や！」と判断し、PASやVCBに「切れ！」と指令を出す。もしこれがなかったら、ZCTが叫んでも誰もスイッチを切ってくれへん。センサー（ZCT）と脳みそ（GR）、どっちが欠けてもあかんのや。",
        "legalEvidence": {
            "regulations": ["電技解釈 第15条（地絡遮断装置の施設）"],
            "essence": "確実な事故除去による保安確保。"
        },
        "caution2026": {
            "title": "継電器試験の実施",
            "description": "GRは定期的な動作試験（継電器試験）が必要。設定値（感度電流、動作時間）が適切か、経年劣化で動作が鈍くなってへんか、年次点検での確認が重要やで。"
        }
    }
};

// DOM Elements
const detailPanel = document.getElementById("detailPanel");
const detailContent = document.getElementById("detailContent");
const equipmentTitle = document.getElementById("equipmentTitle");
const equipmentCategory = document.getElementById("equipmentCategory");
const svg = document.getElementById("singleLineDiagram");

// State
let selectedEquipment = null;

// Initialize
document.addEventListener("DOMContentLoaded", function() {
    initializeEventListeners();
    // Check for hash in URL
    checkUrlHash();
});

// Handle hash changes
window.addEventListener("hashchange", function() {
    checkUrlHash();
});

function checkUrlHash() {
    const hash = window.location.hash.substring(1);
    if (hash && equipmentData[hash]) {
        selectEquipmentById(hash);
    }
}

function selectEquipmentById(equipmentId) {
    const symbol = document.querySelector(`[data-equipment="${equipmentId}"]`);
    if (symbol) {
        // Update selection state
        document.querySelectorAll(".equipment-symbol").forEach(s => s.classList.remove("active"));
        symbol.classList.add("active");
        selectedEquipment = equipmentId;
        displayEquipmentDetails(equipmentData[equipmentId]);
        
        // Scroll symbol into view
        symbol.scrollIntoView({ behavior: "smooth", block: "center" });
    }
}

function initializeEventListeners() {
    // Add click listeners to all equipment symbols
    const symbols = document.querySelectorAll(".equipment-symbol");
    symbols.forEach(symbol => {
        symbol.addEventListener("click", handleEquipmentClick);
        symbol.addEventListener("mouseenter", handleEquipmentHover);
        symbol.addEventListener("mouseleave", handleEquipmentLeave);
    });
}

function handleEquipmentClick(event) {
    const symbol = event.currentTarget;
    const equipmentId = symbol.dataset.equipment;
    
    if (!equipmentId || !equipmentData[equipmentId]) {
        console.warn("Equipment not found:", equipmentId);
        return;
    }
    
    // Update URL hash
    window.location.hash = equipmentId;
    
    // Update selection state
    document.querySelectorAll(".equipment-symbol").forEach(s => s.classList.remove("active"));
    symbol.classList.add("active");
    
    selectedEquipment = equipmentId;
    
    // Display equipment details
    displayEquipmentDetails(equipmentData[equipmentId]);
}

function handleEquipmentHover(event) {
    const symbol = event.currentTarget;
    symbol.style.cursor = "pointer";
}

function handleEquipmentLeave(event) {
    // Could add hover-out effects here if needed
}

function displayEquipmentDetails(equipment) {
    // Update header
    equipmentTitle.textContent = equipment.name + " - " + equipment.fullName;
    equipmentCategory.textContent = equipment.category;
    
    // Build detail HTML with image
    const html = `
        <div class="equipment-detail">
            <!-- Equipment Image -->
            <div class="equipment-image">
                <img src="${equipment.image}" alt="${equipment.fullName}" onerror="this.style.display='none'">
            </div>

            <!-- Field Reality -->
            <div class="detail-section field-reality">
                <div class="section-header">
                    <span class="section-icon">📍</span>
                    <span class="section-title">現場での実体</span>
                </div>
                <div class="section-content">
                    ${equipment.fieldReality}
                </div>
            </div>
            
            <!-- System Logic -->
            <div class="detail-section system-logic">
                <div class="section-header">
                    <span class="section-icon">🧠</span>
                    <span class="section-title">システム上の存在理由</span>
                </div>
                <div class="section-content">
                    ${equipment.systemLogic}
                </div>
            </div>
            
            <!-- Legal Evidence -->
            <div class="detail-section legal-evidence">
                <div class="section-header">
                    <span class="section-icon">📜</span>
                    <span class="section-title">法規エビデンス</span>
                </div>
                <div class="section-content">
                    <ul class="regulation-list">
                        ${equipment.legalEvidence.regulations.map(r => `<li>${r}</li>`).join("")}
                    </ul>
                    <p style="margin-top: 0.75rem; color: var(--text-secondary);">
                        <strong>本質:</strong> ${equipment.legalEvidence.essence}
                    </p>
                </div>
            </div>
            
            <!-- 2026 Caution -->
            <div class="detail-section caution-2026">
                <div class="section-header">
                    <span class="section-icon">⚠️</span>
                    <span class="section-title">2026年注意点</span>
                </div>
                <div class="section-content">
                    <div class="caution-title">${equipment.caution2026.title}</div>
                    <p>${equipment.caution2026.description}</p>
                </div>
            </div>
        </div>
    `;
    
    detailContent.innerHTML = html;
}

// Keyboard navigation
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        // Deselect equipment
        document.querySelectorAll(".equipment-symbol").forEach(s => s.classList.remove("active"));
        selectedEquipment = null;
        window.location.hash = "";
        resetDetailPanel();
    }
});

function resetDetailPanel() {
    equipmentTitle.textContent = "機器を選択してください";
    equipmentCategory.textContent = "";
    detailContent.innerHTML = `
        <div class="welcome-message">
            <div class="welcome-icon">👆</div>
            <h3>単線結線図の機器をクリック！</h3>
            <p>各機器の詳細情報を表示します。</p>
            <ul class="feature-list">
                <li>📍 現場での実体</li>
                <li>🧠 システム上の存在理由</li>
                <li>📜 法規エビデンス</li>
                <li>⚠️ 2026年注意点</li>
            </ul>
        </div>
    `;
}
