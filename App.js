import React, { useEffect, useRef, useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Pressable,
  Modal,
  TextInput,
  StatusBar,
  Animated,
  Easing,
  AccessibilityInfo,
} from "react-native";
import Ionicons from "@expo/vector-icons/Ionicons";
import { Asset } from "expo-asset";
import { useFonts } from "expo-font";
import scorerRecords from "./data/scorers.json";
import { getMatchdayLineup } from "./data/matchday";
import { fetchLiveScores, liveRecordToFixture } from "./services/liveScores";

const Archivo_400Regular = require("@expo-google-fonts/archivo/400Regular/Archivo_400Regular.ttf");
const Archivo_500Medium = require("@expo-google-fonts/archivo/500Medium/Archivo_500Medium.ttf");
const Archivo_600SemiBold = require("@expo-google-fonts/archivo/600SemiBold/Archivo_600SemiBold.ttf");
const Archivo_700Bold = require("@expo-google-fonts/archivo/700Bold/Archivo_700Bold.ttf");
const Archivo_800ExtraBold = require("@expo-google-fonts/archivo/800ExtraBold/Archivo_800ExtraBold.ttf");
const Archivo_900Black = require("@expo-google-fonts/archivo/900Black/Archivo_900Black.ttf");

const C = {
  red: "#D71920",
  redDark: "#A40F17",
  ink: "#121214",
  cream: "#F6F6F3",
  white: "#FFFFFF",
  muted: "#6E6E73",
  line: "#E2E2DE",
  green: "#197449",
  gold: "#E7AE16",
};
const F = {
  regular: "Archivo_400Regular",
  medium: "Archivo_500Medium",
  semibold: "Archivo_600SemiBold",
  bold: "Archivo_700Bold",
  extra: "Archivo_800ExtraBold",
  black: "Archivo_900Black",
};

function AppText({ style, ...props }) {
  return <Text {...props} style={[{ fontFamily: F.regular }, style]} />;
}
const clubLogos = {
  Scottland: require("./assets/scottland.png"),
  Dynamos: require("./assets/dynamos.png"),
  Highlanders: require("./assets/highlanders.png"),
  "CAPS United": require("./assets/caps-united.png"),
  Herentals: require("./assets/herentals.png"),
  MWOS: require("./assets/mwos.png"),
  "Simba Bhora": require("./assets/simba-bhora.png"),
  "FC Platinum": require("./assets/fc-platinum.png"),
  "Bulawayo Chiefs": require("./assets/bulawayo-chiefs.png"),
  "Chicken Inn": require("./assets/chicken-inn.png"),
  TelOne: require("./assets/telone.png"),
  "Manica Diamonds": require("./assets/manica-diamonds.png"),
  "Triangle United": require("./assets/triangle-united.png"),
  "ZPC Kariba": require("./assets/zpc-kariba.png"),
  Agama: require("./assets/agama.png"),
  "Ngezi Platinum": require("./assets/ngezi-platinum.png"),
  "Hard Rock": require("./assets/hard-rock.png"),
  "FC Hunters": require("./assets/fc-hunters.png"),
};
const signingNews = [
  {
    image: require("./assets/dynamos-cullen.jpg"),
    title: "Dynamos announce Cullen English-Brown",
  },
  {
    image: require("./assets/dynamos-salbe.jpg"),
    title: "Salbe Ben Daouda joins the Glamour Boys",
  },
  {
    image: require("./assets/dynamos-mutasa.jpg"),
    title: "Nathan Mutasa unveiled in blue",
  },
];
const fixtures = [
  ["SAT 18 JUL", "Bulawayo Chiefs", "FC Platinum", "15:00", "Barbourfields"],
  ["SAT 18 JUL", "TelOne", "ZPC Kariba", "15:00", "Ascot Stadium"],
  ["SAT 18 JUL", "FC Hunters", "Chicken Inn", "15:00", "Rufaro Stadium"],
  ["SAT 18 JUL", "Ngezi Platinum", "Herentals", "15:00", "Baobab Stadium"],
  ["SAT 18 JUL", "MWOS", "Agama", "15:00", "Ngoni Stadium"],
  ["SAT 18 JUL", "Manica Diamonds", "CAPS United", "15:00", "Gibbo Stadium"],
  ["SUN 19 JUL", "Hard Rock", "Triangle United", "15:00", "Chahwanda"],
  ["SUN 19 JUL", "Highlanders", "Scottland", "15:00", "Barbourfields"],
  ["SUN 19 JUL", "Dynamos", "Simba Bhora", "15:00", "Rufaro Stadium"],
];
const table = [
  ["Scottland", 22, 14, 7, 31, 49, "WWWWW"],
  ["Hard Rock", 22, 12, 6, 22, 42, "WWDLW"],
  ["Dynamos", 22, 10, 10, 17, 40, "DDWWW"],
  ["Ngezi Platinum", 22, 9, 10, 7, 37, "WLDWD"],
  ["CAPS United", 22, 9, 9, 6, 36, "DLDDD"],
  ["Herentals", 22, 10, 6, 4, 36, "DWLWL"],
  ["Highlanders", 22, 7, 13, 6, 34, "WDWDD"],
  ["Simba Bhora", 22, 8, 7, 2, 31, "WLLDW"],
  ["FC Platinum", 22, 5, 13, -1, 28, "LDDDD"],
  ["MWOS", 22, 6, 9, 0, 27, "DDLLL"],
  ["Chicken Inn", 22, 7, 6, -4, 27, "DWLLW"],
  ["Bulawayo Chiefs", 22, 5, 9, -6, 24, "LWDWL"],
  ["ZPC Kariba", 22, 3, 12, -6, 21, "DLDLD"],
  ["FC Hunters", 22, 3, 12, -11, 21, "DWDLD"],
  ["Agama", 22, 4, 7, -15, 19, "DLWLW"],
  ["TelOne", 22, 3, 8, -14, 17, "LDWDL"],
  ["Manica Diamonds", 22, 3, 7, -21, 16, "LDLWL"],
  ["Triangle United", 22, 2, 5, -17, 11, "DLDLL"],
];
const squads = {
  Dynamos: [
    "Tatenda Makoni · GK · 31",
    "Christopher Nettey · DEF · 23",
    "Salbe Ben Daouda · DEF · 14",
    "Cullen English-Brown · DEF · -",
    "Shadreck Nyahwa · MID · 32",
    "Nathan Mutasa · MID · 66",
    "Leeroy Mavunga · MID · 10",
    "Jairos Kasondo · FWD · 9",
    "Keith Seweje · FWD · 30",
  ],
  Scottland: [
    "Prince Tafiremutsa · GK · 70",
    "Peter Muduhwa · DEF · 18",
    "Godknows Murwira · DEF · 21",
    "Walter Musona · FWD · 10",
    "Khama Billiat · FWD · 11",
    "Knowledge Musona · FWD · 17",
  ],
};
const playerImages = {
  "Cullen English-Brown": require("./assets/dynamos-cullen.jpg"),
  "Salbe Ben Daouda": require("./assets/dynamos-salbe.jpg"),
  "Nathan Mutasa": require("./assets/dynamos-mutasa.jpg"),
};
const roleNames = {
  GK: "Goalkeeper",
  DEF: "Defender",
  MID: "Midfielder",
  FWD: "Forward",
};
const parseSquadPlayer = (entry) => {
  const [name, role = "Player", number = "-"] = entry
    .split("·")
    .map((value) => value.trim());
  return { name, role, position: roleNames[role] || role, number };
};
const fantasyPlayers = [
  ["Tafiremutsa", "Scottland", "GK", 6],
  ["Nettey", "Dynamos", "DEF", 5],
  ["Muduhwa", "Highlanders", "DEF", 4],
  ["Murwira", "Scottland", "DEF", 7],
  ["Chaziya", "Simba Bhora", "DEF", 3],
  ["Billiat", "Scottland", "MID", 12],
  ["Nyahwa", "Dynamos", "MID", 6],
  ["Madhanhanga", "Ngezi Platinum", "MID", 5],
  ["Wadi", "CAPS United", "MID", 8],
  ["Navaya", "Hard Rock", "FWD", 14],
  ["Agyemang", "Dynamos", "FWD", 11],
];
const normalizeScorerTeam = (name) => {
  const aliases = {
    "Hardrock FC": "Hard Rock",
    "Dynamos FC": "Dynamos",
    "Scottland FC": "Scottland",
    "Herentals College FC": "Herentals",
    "Simba Bhora FC": "Simba Bhora",
    "Caps United FC": "CAPS United",
    "Highlanders FC": "Highlanders",
    "Bulawayo Chiefs FC": "Bulawayo Chiefs",
    "Ngezi Platinum Stars": "Ngezi Platinum",
    "FC Hunters": "FC Hunters",
    "FC Platinum": "FC Platinum",
    "Chicken Inn FC": "Chicken Inn",
    "MWOS FC": "MWOS",
    "Triangle United FC": "Triangle United",
    "ZPC Kariba FC": "ZPC Kariba",
    "Manica Diamonds FC": "Manica Diamonds",
    "TelOne FC": "TelOne",
    "Agama FC": "Agama",
  };
  return aliases[name] || name.replace(/ FC\s*$/, "");
};
const initials = (n) =>
  n
    .split(" ")
    .map((x) => x[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

function TeamBadge({ name, onPress, size = 38 }) {
  const source = clubLogos[name];
  const badge = source ? (
    <Image
      source={source}
      style={{ width: size, height: size }}
      resizeMode="contain"
    />
  ) : (
    <View style={[s.emptyBadge, { width: size, height: size }]} />
  );
  return onPress ? (
    <Pressable
      onPress={(event) => {
        event.stopPropagation();
        onPress();
      }}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`Open ${name} club page`}
    >
      {badge}
    </Pressable>
  ) : (
    badge
  );
}
function BrandHeader({ title = "CASTLE PSL" }) {
  return (
    <View style={s.header}>
      <Image
        source={require("./assets/castle-psl.png")}
        style={s.pslLogo}
        resizeMode="contain"
      />
      <View style={{ flex: 1 }}>
        <AppText style={s.headerTitle}>{title}</AppText>
        <AppText style={s.headerSub}>ZIMBABWE PREMIER SOCCER LEAGUE</AppText>
      </View>
      <Ionicons name="search" size={22} />
      <Ionicons
        name="notifications-outline"
        size={22}
        style={{ marginLeft: 16 }}
      />
    </View>
  );
}
function Label({ children }) {
  return <AppText style={s.label}>{children}</AppText>;
}
function Latest() {
  const [match, setMatch] = useState(null);
  const [club, setClub] = useState(null);
  const [liveMatches, setLiveMatches] = useState([]);
  const [feedState, setFeedState] = useState("loading");

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      try {
        const records = await fetchLiveScores();
        if (active) {
          setLiveMatches(records);
          setFeedState(records.length ? "live" : "quiet");
        }
      } catch {
        if (active) setFeedState("unavailable");
      }
    };
    refresh();
    const timer = setInterval(refresh, 15000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  if (club)
    return (
      <ClubPage
        name={club}
        close={() => setClub(null)}
        openMatch={(fixture) => {
          setClub(null);
          setMatch(fixture);
        }}
      />
    );
  if (match)
    return (
      <MatchDetail
        match={match}
        close={() => setMatch(null)}
        openClub={(name) => {
          setMatch(null);
          setClub(name);
        }}
        openMatch={setMatch}
      />
    );

  const scheduledMatches = fixtures.map((fixture, index) => ({
    id: `scheduled-${index}-${fixture[1]}-${fixture[2]}`,
    fixture,
    date: fixture[0],
    home: fixture[1],
    away: fixture[2],
    kickoff: fixture[3],
    venue: fixture[4],
    status: "UPCOMING",
    homeScore: null,
    awayScore: null,
  }));
  const matchRail = liveMatches.length ? liveMatches : scheduledMatches;

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <BrandHeader title="LATEST" />
      <View style={s.hero}>
        <Image
          source={require("./assets/dynamos-match.jpg")}
          style={s.heroImage}
        />
        <View style={s.heroShade} />
        <View style={s.heroCopy}>
          <Label>FEATURED · ZIMBABWE FOOTBALL</Label>
          <AppText style={s.heroTitle}>DEMBARE{`\n`}DELIVERS.</AppText>
          <AppText style={s.heroBody}>
            Real players, real clubs and the stories shaping our league.
          </AppText>
          <Pressable style={s.primary}>
            <AppText style={s.primaryText}>Read match report</AppText>
            <Ionicons name="arrow-forward" color="white" size={16} />
          </Pressable>
        </View>
      </View>
      <View style={s.liveSection}>
        <View style={s.liveSectionHead}>
          <View style={s.liveTitleLine}>
            <View
              style={[s.liveDot, feedState === "live" && s.liveDotActive]}
            />
            <AppText style={s.liveSectionTitle}>
              {liveMatches.length ? "Live matches" : "Today’s matches"}
            </AppText>
          </View>
          {liveMatches.length ? (
            <AppText style={s.liveCount}>{liveMatches.length} LIVE</AppText>
          ) : (
            <AppText style={s.matchdayLabel}>MATCHDAY 23</AppText>
          )}
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={s.liveRail}
        >
          {matchRail.map((record) => {
            const isLive = record.status === "LIVE";
            const hasScore =
              record.homeScore != null && record.awayScore != null;
            return (
              <Pressable
                key={record.id}
                style={({ pressed }) => [
                  s.liveMatchCard,
                  isLive && s.liveMatchCardActive,
                  pressed && s.liveMatchCardPressed,
                ]}
                onPress={() =>
                  setMatch(record.fixture || liveRecordToFixture(record))
                }
                accessibilityRole="button"
                accessibilityLabel={`Open match ${record.home} against ${record.away}`}
              >
                <View style={s.liveMatchTop}>
                  <View style={s.liveStatusLine}>
                    {isLive ? <View style={s.livePulse} /> : null}
                    <AppText
                      style={[s.liveMinute, !isLive && s.upcomingStatus]}
                    >
                      {isLive
                        ? record.minute
                          ? `${record.minute}’ LIVE`
                          : "LIVE"
                        : record.date}
                    </AppText>
                  </View>
                  <AppText style={s.liveVenue} numberOfLines={1}>
                    {record.venue}
                  </AppText>
                </View>
                <View style={s.liveMatchup}>
                  <View style={s.liveClubSide}>
                    <TeamBadge name={record.home} size={42} />
                    <AppText style={s.liveTeamName} numberOfLines={2}>
                      {record.home}
                    </AppText>
                  </View>
                  <View
                    style={[s.liveScoreBox, isLive && s.liveScoreBoxActive]}
                  >
                    <AppText
                      style={[s.liveScore, isLive && s.liveScoreActiveText]}
                    >
                      {hasScore
                        ? `${record.homeScore} – ${record.awayScore}`
                        : record.kickoff}
                    </AppText>
                    <AppText
                      style={[s.liveScoreSub, isLive && { color: "#FFE0E1" }]}
                    >
                      {isLive ? "LIVE" : "CAT"}
                    </AppText>
                  </View>
                  <View style={s.liveClubSide}>
                    <TeamBadge name={record.away} size={42} />
                    <AppText style={s.liveTeamName} numberOfLines={2}>
                      {record.away}
                    </AppText>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>
      <View style={s.content}>
        <AppText style={s.h2}>Latest news</AppText>
        {signingNews.map((item, i) => (
          <View style={s.signingCard} key={item.title}>
            <Image source={item.image} style={s.signingImage} />
            <View style={s.signingCopy}>
              <Label>DYNAMOS · NEW SIGNING</Label>
              <AppText style={s.rowTitle}>{item.title}</AppText>
              <AppText style={s.meta}>
                {i + 1}h ago · Official club media
              </AppText>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
function Fantasy() {
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <BrandHeader title="FANTASY PSL" />
      <View style={s.darkHead}>
        <Label>GAMEWEEK 27</Label>
        <AppText style={s.heroTitle}>
          Your team.{`\n`}Your bragging rights.
        </AppText>
        <View style={s.stats}>
          {[
            ["POINTS", "68"],
            ["OVERALL", "12,481"],
            ["BUDGET", "$24.5m"],
          ].map((x) => (
            <View key={x[0]}>
              <AppText style={s.meta}>{x[0]}</AppText>
              <AppText style={s.stat}>{x[1]}</AppText>
            </View>
          ))}
        </View>
      </View>
      <View style={s.pitch}>
        <View style={s.half} />
        {[
          ["Ncube", "HI"],
          ["Mapfumo", "DY"],
          ["Moyo", "FP"],
          ["Mushure", "CU"],
          ["Banda", "SC"],
          ["Chikuhwa", "SB"],
          ["Mutizwa", "NP"],
        ].map((p, i) => (
          <View
            key={p[0]}
            style={[
              s.player,
              {
                left: [168, 35, 168, 300, 45, 168, 290][i],
                top: [18, 125, 115, 125, 260, 245, 260][i],
              },
            ]}
          >
            <View style={s.shirt}>
              <AppText style={s.shirtText}>{p[1]}</AppText>
            </View>
            <AppText style={s.playerName}>{p[0]}</AppText>
          </View>
        ))}
      </View>
      <View style={s.content}>
        <Pressable style={s.wideButton}>
          <Ionicons name="people" color="white" size={18} />
          <AppText style={s.primaryText}>Edit squad</AppText>
        </Pressable>
        <Pressable style={s.outlineButton}>
          <Ionicons name="stats-chart" size={18} />
          <AppText style={s.buttonText}>View leagues</AppText>
        </Pressable>
        <AppText style={[s.meta, { textAlign: "center" }]}>
          Deadline: Sat 19 Jul, 12:00 CAT
        </AppText>
      </View>
    </ScrollView>
  );
}

function FantasyPlayerCard({ player, compact = false }) {
  return (
    <View style={[s.fantasyPlayer, compact && s.fantasyPlayerCompact]}>
      <View style={s.kitTile}>
        <Ionicons name="shirt" size={compact ? 24 : 30} color={C.red} />
      </View>
      <AppText style={s.fantasyPlayerName} numberOfLines={1}>
        {player[0]}
      </AppText>
      <AppText style={s.fantasyPoints}>{player[3]}</AppText>
    </View>
  );
}

function FantasyPitch({ close }) {
  const rows = [
    fantasyPlayers.slice(0, 1),
    fantasyPlayers.slice(1, 5),
    fantasyPlayers.slice(5, 9),
    fantasyPlayers.slice(9, 11),
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close} style={s.roundBack}>
          <Ionicons name="arrow-back" size={22} />
        </Pressable>
        <View style={{ flex: 1, alignItems: "center" }}>
          <AppText style={s.headerTitle}>Mbare Lions</AppText>
          <AppText style={s.headerSub}>GAMEWEEK 23</AppText>
        </View>
        <Ionicons name="ellipsis-horizontal" size={22} />
      </View>
      <View style={s.fantasyScoreStrip}>
        <View>
          <AppText style={s.fantasyScore}>41</AppText>
          <AppText style={s.fantasyScoreLabel}>AVERAGE</AppText>
        </View>
        <View style={s.fantasyScoreMain}>
          <AppText style={s.fantasyScoreMainNumber}>68</AppText>
          <AppText style={s.primaryText}>TOTAL POINTS</AppText>
        </View>
        <View>
          <AppText style={s.fantasyScore}>117</AppText>
          <AppText style={s.fantasyScoreLabel}>HIGHEST</AppText>
        </View>
      </View>
      <View style={s.fantasyPitch}>
        <View style={s.pitchBox} />
        <View style={s.pitchCircle} />
        {rows.map((row, index) => (
          <View style={s.fantasyFormationRow} key={index}>
            {row.map((player) => (
              <FantasyPlayerCard key={player[0]} player={player} />
            ))}
          </View>
        ))}
      </View>
      <View style={s.fantasyBench}>
        <AppText style={s.h2}>Bench</AppText>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {[
            ["Makarati", "Dynamos", "DEF", 2],
            ["Musona", "Scottland", "FWD", 8],
            ["Adeogun", "Highlanders", "FWD", 5],
            ["Chigwida", "CAPS United", "MID", 3],
          ].map((player) => (
            <FantasyPlayerCard compact key={player[0]} player={player} />
          ))}
        </ScrollView>
      </View>
    </ScrollView>
  );
}

function FantasyV2() {
  const [mode, setMode] = useState("Fantasy");
  const [screen, setScreen] = useState("home");
  const [panel, setPanel] = useState(null);
  if (screen === "pitch")
    return <FantasyPitch close={() => setScreen("home")} />;
  if (panel) {
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.subHeader}>
          <Pressable onPress={() => setPanel(null)} style={s.roundBack}>
            <Ionicons name="arrow-back" size={22} />
          </Pressable>
          <AppText style={[s.headerTitle, { flex: 1, marginLeft: 14 }]}>
            {panel.toUpperCase()}
          </AppText>
        </View>
        <View style={s.content}>
          <View style={s.fantasyInfoHero}>
            <Ionicons name="trophy" size={34} color="white" />
            <AppText style={s.fantasyInfoTitle}>{panel}</AppText>
            <AppText style={s.fantasyInfoCopy}>
              The full {panel.toLowerCase()} workspace is ready for live data
              and account services.
            </AppText>
          </View>
          {[
            "Overview",
            "Gameweek 23",
            "My selections",
            "Rules and scoring",
          ].map((item) => (
            <Pressable style={s.menuRow} key={item}>
              <AppText style={s.menuText}>{item}</AppText>
              <Ionicons name="chevron-forward" color={C.muted} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    );
  }
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.fantasyHeader}>
        <View style={s.fantasyModeSwitch}>
          {["Fantasy", "Challenge", "Draft"].map((item) => (
            <Pressable
              key={item}
              onPress={() => setMode(item)}
              style={[
                s.fantasyModeButton,
                mode === item && s.fantasyModeActive,
              ]}
            >
              <AppText
                style={[s.fantasyModeText, mode === item && { color: C.ink }]}
              >
                {item}
              </AppText>
            </Pressable>
          ))}
        </View>
        {mode === "Fantasy" ? (
          <View style={s.fantasyHeroCopy}>
            <AppText style={s.fantasyHeroTitle}>Fantasy PSL</AppText>
            <AppText style={s.fantasyHeroBody}>
              Build your Zimbabwe XI. Score every matchweek.
            </AppText>
            <View style={s.managerLine}>
              <View style={s.managerBadge}>
                <AppText style={s.primaryText}>TN</AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={s.fantasyTeamName}>Mbare Lions</AppText>
                <AppText style={s.fantasyHeroBody}>
                  Takudzwa Nhamo · Zimbabwe
                </AppText>
              </View>
              <Ionicons name="arrow-forward" color="white" size={22} />
            </View>
            <View style={s.fantasyMetrics}>
              <View>
                <AppText style={s.fantasyMetricNumber}>41</AppText>
                <AppText style={s.fantasyHeroBody}>Average</AppText>
              </View>
              <View>
                <AppText style={s.fantasyMetricNumber}>68</AppText>
                <AppText style={s.fantasyHeroBody}>Points</AppText>
              </View>
              <View>
                <AppText style={s.fantasyMetricNumber}>117</AppText>
                <AppText style={s.fantasyHeroBody}>Highest</AppText>
              </View>
            </View>
            <Pressable
              onPress={() => setScreen("pitch")}
              style={s.fantasyManage}
            >
              <Ionicons name="football" color={C.red} />
              <AppText style={s.buttonText}>View my team</AppText>
              <Ionicons name="chevron-forward" color={C.red} />
            </Pressable>
          </View>
        ) : (
          <View style={s.fantasyHeroCopy}>
            <AppText style={s.fantasyHeroTitle}>{mode}</AppText>
            <AppText style={s.fantasyHeroBody}>
              {mode === "Challenge"
                ? "Pick a fresh team for a short competition."
                : "Build a unique squad in a private league draft."}
            </AppText>
            <Pressable onPress={() => setPanel(mode)} style={s.fantasyManage}>
              <AppText style={s.buttonText}>Open {mode}</AppText>
              <Ionicons name="arrow-forward" color={C.red} />
            </Pressable>
          </View>
        )}
      </View>
      <View style={s.content}>
        {[
          "Fixtures",
          "Fixture difficulty rating",
          "Player statistics",
          "Set-piece takers",
        ].map((item) => (
          <Pressable
            key={item}
            onPress={() => setPanel(item)}
            style={s.fantasyMenuRow}
          >
            <AppText style={s.menuText}>{item}</AppText>
            <Ionicons name="chevron-forward" color={C.muted} />
          </Pressable>
        ))}
        <AppText style={s.h2}>Leagues & cups</AppText>
        <View style={s.modeSwitch}>
          <Pressable style={[s.modeButton, s.modeActive]}>
            <AppText style={s.buttonText}>Leagues</AppText>
          </Pressable>
          <Pressable style={s.modeButton}>
            <AppText style={s.buttonText}>Cups</AppText>
          </Pressable>
        </View>
        {[
          "Zimbabwe Overall",
          "Dynamos Supporters",
          "Harare Friends League",
        ].map((name, index) => (
          <Pressable key={name} onPress={() => setPanel(name)} style={s.league}>
            <View style={s.leagueIcon}>
              <AppText style={s.primaryText}>{index + 1}</AppText>
            </View>
            <View style={{ flex: 1 }}>
              <AppText style={s.team}>{name}</AppText>
              <AppText style={s.meta}>
                {index === 0 ? "Overall rank 12,481" : `${14 - index} managers`}
              </AppText>
            </View>
            <Ionicons name="chevron-forward" color={C.muted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
function Season() {
  const [tab, setTab] = useState("Matches");
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <BrandHeader title="2025 SEASON" />
      <View style={s.tabs}>
        {["Matches", "Table", "Stats"].map((t) => (
          <Pressable
            onPress={() => setTab(t)}
            key={t}
            style={[s.tab, tab === t && s.tabActive]}
          >
            <AppText style={[s.tabText, tab === t && { color: C.ink }]}>
              {t}
            </AppText>
          </Pressable>
        ))}
      </View>
      <View style={s.content}>
        {tab === "Matches" && (
          <>
            <View style={s.week}>
              <Ionicons name="chevron-back" color="white" />
              <View>
                <AppText style={s.meta}>MATCHWEEK</AppText>
                <AppText style={s.weekNo}>27</AppText>
              </View>
              <Ionicons name="chevron-forward" color="white" />
            </View>
            {fixtures.map((f) => (
              <View style={s.fixture} key={f[1]}>
                <View style={s.fixtureMeta}>
                  <AppText style={s.meta}>{f[0]}</AppText>
                  <AppText style={s.meta}>{f[4]}</AppText>
                </View>
                <View style={s.fixtureTeams}>
                  <AppText style={s.team}>{f[1]}</AppText>
                  <TeamBadge name={f[1]} />
                  <AppText style={s.time}>{f[3]}</AppText>
                  <TeamBadge name={f[2]} />
                  <AppText style={s.team}>{f[2]}</AppText>
                </View>
              </View>
            ))}
          </>
        )}
        {tab === "Table" && (
          <>
            <View style={s.tableHead}>
              <AppText style={s.pos}>POS</AppText>
              <AppText style={{ flex: 1 }}>CLUB</AppText>
              <AppText style={s.col}>P</AppText>
              <AppText style={s.col}>W</AppText>
              <AppText style={s.col}>GD</AppText>
              <AppText style={s.col}>PTS</AppText>
            </View>
            {table.map((r, i) => (
              <View style={s.tableRow} key={r[0]}>
                <AppText style={s.pos}>{i + 1}</AppText>
                <TeamBadge name={r[0]} />
                <AppText style={[s.team, { flex: 1 }]}>{r[0]}</AppText>
                <AppText style={s.col}>{r[1]}</AppText>
                <AppText style={s.col}>{r[2]}</AppText>
                <AppText style={s.col}>{r[4]}</AppText>
                <AppText style={[s.col, s.points]}>{r[5]}</AppText>
              </View>
            ))}
            <AppText style={s.dataNote}>
              Updated 18 July 2026 · reconciled from current results
            </AppText>
          </>
        )}
        {tab === "Stats" && (
          <>
            <Label>VERIFIED PLAYER RECORD</Label>
            <AppText style={s.h2}>2026 leaders</AppText>
            <View style={s.statCard}>
              <Label>GOALS</Label>
              <AppText style={s.rank}>01</AppText>
              <View style={{ flex: 1 }}>
                <AppText style={s.team}>Knowledge Musona</AppText>
                <AppText style={s.meta}>Scottland · verified 3 Jul</AppText>
              </View>
              <AppText style={s.bigStat}>8</AppText>
            </View>
            <AppText style={s.dataNote}>
              Only independently verified totals are published. Full scorer
              records will update as match sheets are confirmed.
            </AppText>
            <Label>DYNAMOS · REGISTERED SQUAD</Label>
            {[
              "Tatenda Makoni · GK · 31",
              "Christopher Nettey · DEF · 23",
              "Shadreck Nyahwa · MID · 32",
              "Leeroy Mavunga · MID · 10",
              "Jairos Kasondo · FWD · 9",
              "Keith Seweje · FWD · 30",
            ].map((r, i) => (
              <View style={s.statCard} key={r}>
                <AppText style={s.rank}>0{i + 1}</AppText>
                <AppText style={[s.team, { flex: 1 }]}>{r}</AppText>
              </View>
            ))}
          </>
        )}
      </View>
    </ScrollView>
  );
}
function TableView({ onClub, initialMode = "Short" }) {
  const [mode, setMode] = useState(initialMode);
  const canvasWidth = mode === "Full" ? 690 : mode === "Form" ? 560 : 540;
  return (
    <View>
      <View style={s.modeSwitch}>
        {["Short", "Full", "Form"].map((m) => (
          <Pressable
            key={m}
            onPress={() => setMode(m)}
            style={[s.modeButton, mode === m && s.modeActive]}
          >
            <AppText style={s.buttonText}>{m}</AppText>
          </Pressable>
        ))}
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator>
        <View style={{ width: canvasWidth }}>
          <View style={s.cleanTableHead}>
            <AppText style={s.posCell}>POS</AppText>
            <AppText style={s.clubHead}>CLUB</AppText>
            <AppText style={s.numCell}>P</AppText>
            {mode !== "Form" && (
              <>
                <AppText style={s.numCell}>W</AppText>
                {mode === "Full" && (
                  <>
                    <AppText style={s.numCell}>D</AppText>
                    <AppText style={s.numCell}>L</AppText>
                  </>
                )}
                <AppText style={s.numCell}>GD</AppText>
              </>
            )}
            <AppText style={mode === "Form" ? s.formHead : s.numCell}>
              {mode === "Form" ? "FORM" : "PTS"}
            </AppText>
          </View>
          {table.map((r, i) => (
            <View style={s.cleanTableRow} key={r[0]}>
              <AppText
                style={[s.posCell, i < 3 && s.topPos, i > 14 && s.dropPos]}
              >
                {i + 1}
              </AppText>
              <Pressable style={s.clubCell} onPress={() => onClub?.(r[0])}>
                <TeamBadge name={r[0]} size={32} />
                <AppText style={s.clubName} numberOfLines={1}>
                  {r[0]}
                </AppText>
              </Pressable>
              <AppText style={s.numCell}>{r[1]}</AppText>
              {mode !== "Form" && (
                <>
                  <AppText style={s.numCell}>{r[2]}</AppText>
                  {mode === "Full" && (
                    <>
                      <AppText style={s.numCell}>{r[3]}</AppText>
                      <AppText style={s.numCell}>{r[1] - r[2] - r[3]}</AppText>
                    </>
                  )}
                  <AppText style={s.numCell}>
                    {r[4] > 0 ? `+${r[4]}` : r[4]}
                  </AppText>
                </>
              )}
              {mode === "Form" ? (
                <View style={s.formCell}>
                  {r[6].split("").map((x, j) => (
                    <AppText
                      key={j}
                      style={[
                        s.formDot,
                        x === "W" ? s.formW : x === "D" ? s.formD : s.formL,
                      ]}
                    >
                      {x}
                    </AppText>
                  ))}
                </View>
              ) : (
                <AppText style={[s.numCell, s.points]}>{r[5]}</AppText>
              )}
            </View>
          ))}
        </View>
      </ScrollView>
      <AppText style={s.dataNote}>
        Updated 18 July 2026 · cross-checked with SofaScore and TNT Sports.
      </AppText>
    </View>
  );
}

function PlayerPage({ player, club, close, openMatch }) {
  const [tab, setTab] = useState("Overview");
  const [followed, setFollowed] = useState(false);
  const [notice, setNotice] = useState("");
  const scorer = scorerRecords.find(
    (record) => record.name.toLowerCase() === player.name.toLowerCase(),
  );
  const clubFixtures = fixtures.filter(
    (fixture) => fixture[1] === club || fixture[2] === club,
  );
  const nextMatch = clubFixtures[0];
  const photo = playerImages[player.name];
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.playerHero}>
        <Pressable onPress={close} style={s.playerBack}>
          <Ionicons name="arrow-back" size={22} color="white" />
        </Pressable>
        <Pressable
          onPress={() => setFollowed((value) => !value)}
          style={[s.followButton, followed && s.followButtonActive]}
        >
          <AppText style={s.primaryText}>
            {followed ? "Following" : "Follow"}
          </AppText>
        </Pressable>
        {photo ? (
          <Image source={photo} style={s.playerHeroPhoto} resizeMode="cover" />
        ) : (
          <View style={s.playerSilhouette}>
            <Ionicons name="person" size={98} color="#ffffffdd" />
          </View>
        )}
        <View style={s.playerHeroCopy}>
          <AppText style={s.playerFirstName}>
            {player.name.split(" ")[0]}
          </AppText>
          <AppText style={s.playerLastName} numberOfLines={2}>
            {player.name.split(" ").slice(1).join(" ") || player.name}
          </AppText>
          <View style={s.playerClubLine}>
            <TeamBadge name={club} size={26} />
            <AppText style={s.playerClubText}>
              {club} · {player.number} {player.position}
            </AppText>
          </View>
        </View>
      </View>
      <View style={s.playerActions}>
        <Pressable
          style={s.playerAction}
          onPress={() => setNotice("Club shop structure opened")}
        >
          <AppText style={s.primaryText}>Club shop</AppText>
          <Ionicons name="open-outline" color="white" />
        </Pressable>
        <Pressable
          style={s.playerAction}
          onPress={() => setNotice("Profile link copied")}
        >
          <AppText style={s.primaryText}>Share profile</AppText>
          <Ionicons name="share-social" color="white" />
        </Pressable>
      </View>
      {notice ? (
        <Pressable style={s.profileNotice} onPress={() => setNotice("")}>
          <Ionicons name="checkmark-circle" color="white" />
          <AppText style={s.primaryText}>{notice}</AppText>
        </Pressable>
      ) : null}
      <View style={s.playerTabs}>
        {["Overview", "Matches", "Stats"].map((item) => (
          <Pressable
            key={item}
            onPress={() => setTab(item)}
            style={[s.playerTab, tab === item && s.playerTabActive]}
          >
            <AppText style={[s.tabText, tab === item && { color: C.ink }]}>
              {item}
            </AppText>
          </Pressable>
        ))}
      </View>
      <View style={s.content}>
        {tab === "Overview" && (
          <>
            <View style={s.playerOverviewGrid}>
              {[
                ["Club", club],
                ["Position", player.position],
                ["Shirt number", player.number],
                ["Nationality", player.nation || "Not verified"],
                ["PSL goals", scorer?.goals ?? "—"],
                ["Scorer rank", scorer?.rank ?? "—"],
                ["Status", followed ? "Following" : "Available"],
              ].map(([label, value]) => (
                <View style={s.playerOverviewItem} key={label}>
                  <AppText style={s.meta}>{label}</AppText>
                  <AppText style={s.team} numberOfLines={2}>
                    {value}
                  </AppText>
                </View>
              ))}
            </View>
            <AppText style={s.h2}>Next match</AppText>
            {nextMatch ? (
              <Pressable
                style={s.nextMatchCard}
                onPress={() => openMatch(nextMatch)}
              >
                <View style={s.nextMatchTeams}>
                  <TeamBadge name={nextMatch[1]} size={42} />
                  <AppText style={s.team}>{nextMatch[1]}</AppText>
                  <AppText style={s.kickoffText}>{nextMatch[3]}</AppText>
                  <AppText style={s.team}>{nextMatch[2]}</AppText>
                  <TeamBadge name={nextMatch[2]} size={42} />
                </View>
                <AppText style={s.matchMeta}>
                  {nextMatch[0]} · {nextMatch[4]}
                </AppText>
              </Pressable>
            ) : (
              <View style={s.emptyState}>
                <AppText style={s.team}>
                  Next fixture awaiting confirmation
                </AppText>
              </View>
            )}
          </>
        )}
        {tab === "Matches" && (
          <>
            <AppText style={s.h2}>Club fixtures</AppText>
            {clubFixtures.map((fixture) => (
              <Pressable
                key={`${fixture[1]}-${fixture[2]}`}
                style={s.playerMatchRow}
                onPress={() => openMatch(fixture)}
              >
                <TeamBadge name={fixture[1]} size={32} />
                <AppText style={[s.team, { flex: 1 }]}>{fixture[1]}</AppText>
                <AppText style={s.time}>{fixture[3]}</AppText>
                <AppText style={[s.team, { flex: 1, textAlign: "right" }]}>
                  {fixture[2]}
                </AppText>
                <TeamBadge name={fixture[2]} size={32} />
              </Pressable>
            ))}
          </>
        )}
        {tab === "Stats" && (
          <>
            <AppText style={s.h2}>2026 league record</AppText>
            <View style={s.playerOverviewGrid}>
              {[
                ["Goals", scorer?.goals ?? "Awaiting data"],
                ["Rank", scorer?.rank ?? "Awaiting data"],
                ["Assists", "Awaiting data"],
                ["Appearances", "Awaiting data"],
              ].map(([label, value]) => (
                <View style={s.playerOverviewItem} key={label}>
                  <AppText style={s.meta}>{label}</AppText>
                  <AppText style={s.team}>{value}</AppText>
                </View>
              ))}
            </View>
            <AppText style={s.dataNote}>
              Unconfirmed figures stay hidden until a reliable match-sheet
              source is available.
            </AppText>
          </>
        )}
      </View>
    </ScrollView>
  );
}

function ClubPage({ name, close, openMatch }) {
  const row = table.find((r) => r[0] === name);
  const players = squads[name] || [];
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [clubTool, setClubTool] = useState(null);
  const [followed, setFollowed] = useState(false);
  if (selectedPlayer)
    return (
      <PlayerPage
        player={selectedPlayer}
        club={name}
        close={() => setSelectedPlayer(null)}
        openMatch={openMatch}
      />
    );
  if (clubTool)
    return <FeaturePage tool={clubTool} close={() => setClubTool(null)} />;
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
        <AppText style={[s.headerTitle, { flex: 1, marginLeft: 15 }]}>
          {name.toUpperCase()}
        </AppText>
        <Pressable onPress={() => setFollowed((value) => !value)}>
          <Ionicons
            name={followed ? "star" : "star-outline"}
            color={followed ? C.red : C.ink}
            size={24}
          />
        </Pressable>
      </View>
      <View style={s.clubHero}>
        <TeamBadge name={name} size={86} />
        <AppText style={s.clubHeroTitle}>{name}</AppText>
        <AppText style={s.meta}>CASTLE LAGER PSL · ZIMBABWE</AppText>
        {row && (
          <View style={s.clubNumbers}>
            <View>
              <AppText style={s.bigStat}>#{table.indexOf(row) + 1}</AppText>
              <AppText style={s.meta}>POSITION</AppText>
            </View>
            <View>
              <AppText style={s.bigStat}>{row[5]}</AppText>
              <AppText style={s.meta}>POINTS</AppText>
            </View>
            <View>
              <AppText style={s.bigStat}>{row[1]}</AppText>
              <AppText style={s.meta}>PLAYED</AppText>
            </View>
          </View>
        )}
      </View>
      <View style={s.content}>
        <Label>FIRST TEAM</Label>
        <AppText style={s.h2}>2026 squad</AppText>
        {players.length ? (
          players.map((p) => (
            <Pressable
              style={s.playerRow}
              key={p}
              onPress={() => setSelectedPlayer(parseSquadPlayer(p))}
            >
              <View style={s.playerAvatar}>
                {playerImages[parseSquadPlayer(p).name] ? (
                  <Image
                    source={playerImages[parseSquadPlayer(p).name]}
                    style={s.playerRowPhoto}
                  />
                ) : (
                  <Ionicons name="person" color={C.muted} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <AppText style={s.team}>{parseSquadPlayer(p).name}</AppText>
                <AppText style={s.meta}>
                  {parseSquadPlayer(p).number} · {parseSquadPlayer(p).position}
                </AppText>
              </View>
              <Ionicons name="chevron-forward" color={C.muted} />
            </Pressable>
          ))
        ) : (
          <View style={s.emptyState}>
            <Ionicons name="shield-outline" size={30} color={C.muted} />
            <AppText style={s.team}>Squad verification in progress</AppText>
            <AppText style={s.meta}>
              We only publish players confirmed by club or PSL records.
            </AppText>
          </View>
        )}
        <AppText style={s.h2}>Club tools</AppText>
        <View style={s.featureGrid}>
          {[
            ["notifications", "Match alerts"],
            ["calendar", "Fixtures"],
            ["newspaper", "Club news"],
            ["map", "Home venue"],
          ].map((x) => (
            <Pressable
              style={s.featureTile}
              key={x[1]}
              onPress={() => setClubTool(x[1])}
            >
              <Ionicons name={x[0]} size={21} color={C.red} />
              <AppText style={s.team}>{x[1]}</AppText>
            </Pressable>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

function buildTimeline(match, coverage, exactTeamNews) {
  if (coverage?.events?.length) {
    const labels = {
      goal: "Goal",
      own_goal: "Own goal",
      penalty: "Penalty scored",
      yellow_card: "Yellow card",
      red_card: "Red card",
      substitution: "Substitution",
      half_time: "Half-time",
      full_time: "Full-time",
      var: "VAR review",
    };
    return [...coverage.events].reverse().map((event, index) => {
      const type = event.type || "update";
      return {
        id: event.id || `${type}-${event.minute ?? index}-${index}`,
        time: event.minute != null ? `${event.minute}’` : event.time || "—",
        icon: type.includes("card")
          ? "card"
          : type === "substitution"
            ? "swap-horizontal"
            : type === "var"
              ? "tv-outline"
              : "football",
        title: event.title || labels[type] || "Match update",
        copy:
          event.copy ||
          [
            event.player,
            event.assist ? `Assist: ${event.assist}` : null,
            event.team,
          ]
            .filter(Boolean)
            .join(" · "),
        active: true,
      };
    });
  }
  return [
    {
      time: "T−75",
      icon: "people",
      title: "Team news",
      copy: exactTeamNews
        ? "Both reported line-ups are available."
        : "Waiting for line-ups confirmed for this fixture.",
      active: exactTeamNews,
    },
    {
      time: "T−30",
      icon: "walk",
      title: "Warm-ups",
      copy: "Venue update and late changes will appear here.",
    },
    {
      time: match[3],
      icon: "football",
      title: "Kick-off",
      copy: `${match[1]} v ${match[2]} · ${match[4]}`,
    },
  ];
}

function MatchDetail({ match, close, openClub, openMatch }) {
  const [tab, setTab] = useState("Preview");
  const [side, setSide] = useState(match[1]);
  const [squadGroup, setSquadGroup] = useState("Starting XI");
  const [reminded, setReminded] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [motmVote, setMotmVote] = useState(null);
  const coverage = match.coverage || null;
  const isFinished = coverage?.status === "FT";
  const home = table.find((r) => r[0] === match[1]);
  const away = table.find((r) => r[0] === match[2]);
  const opponent = side === match[1] ? match[2] : match[1];
  const lineup = getMatchdayLineup(side, opponent);
  const homeLineup = getMatchdayLineup(match[1], match[2]);
  const awayLineup = getMatchdayLineup(match[2], match[1]);
  const exactTeamNews = homeLineup?.exactMatch && awayLineup?.exactMatch;
  const timeline = buildTimeline(match, coverage, exactTeamNews);
  if (selectedPlayer) {
    return (
      <PlayerPage
        player={selectedPlayer}
        club={side}
        close={() => setSelectedPlayer(null)}
        openMatch={(fixture) => {
          setSelectedPlayer(null);
          openMatch(fixture);
        }}
      />
    );
  }
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close}>
          <Ionicons name="arrow-back" size={24} />
        </Pressable>
        <AppText style={[s.headerTitle, { flex: 1, marginLeft: 15 }]}>
          MATCH CENTRE
        </AppText>
        <Pressable
          style={[s.smallPill, reminded && { backgroundColor: "#dcefe3" }]}
          onPress={() => setReminded((value) => !value)}
        >
          <Ionicons
            name={reminded ? "notifications" : "notifications-outline"}
            color={reminded ? C.green : C.ink}
          />
          <AppText style={s.meta}>
            {reminded ? "Reminder on" : "Remind me"}
          </AppText>
        </Pressable>
      </View>
      <View style={s.matchHero}>
        <Pressable onPress={() => openClub(match[1])} style={s.matchSide}>
          <TeamBadge name={match[1]} size={66} />
          <AppText style={s.matchTeam}>{match[1]}</AppText>
        </Pressable>
        <View style={s.kickoff}>
          <AppText style={s.kickoffText}>
            {coverage?.homeScore != null && coverage?.awayScore != null
              ? `${coverage.homeScore} – ${coverage.awayScore}`
              : match[3]}
          </AppText>
          <AppText style={s.meta}>
            {coverage
              ? coverage.status === "LIVE"
                ? `${coverage.minute || ""}’ LIVE`
                : coverage.status
              : "CAT"}
          </AppText>
        </View>
        <Pressable onPress={() => openClub(match[2])} style={s.matchSide}>
          <TeamBadge name={match[2]} size={66} />
          <AppText style={s.matchTeam}>{match[2]}</AppText>
        </Pressable>
      </View>
      <AppText style={s.matchMeta}>
        Castle Lager PSL · Matchday 23{`\n`}
        {match[0]} · {match[4]}
      </AppText>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.matchTabs}
      >
        {[
          "Preview",
          "Squads",
          "Timeline",
          "Match Stats",
          "Players",
          "Vote",
          "Table",
          "Match Info",
        ].map((t) => (
          <Pressable
            key={t}
            onPress={() => setTab(t)}
            style={[s.matchTab, tab === t && s.matchTabActive]}
          >
            <AppText style={[s.tabText, tab === t && { color: C.ink }]}>
              {t}
            </AppText>
          </Pressable>
        ))}
      </ScrollView>
      <View style={s.content}>
        {tab === "Preview" && (
          <>
            <AppText style={s.h2}>Team form</AppText>
            {[home, away].map((r, i) => (
              <Pressable
                key={i}
                style={s.formTeam}
                onPress={() => openClub(r?.[0] || match[i + 1])}
              >
                <TeamBadge name={r?.[0] || match[i + 1]} size={36} />
                <AppText style={[s.team, { flex: 1 }]}>
                  {r?.[0] || match[i + 1]}
                </AppText>
                <View style={s.formCell}>
                  {(r?.[6] || "-----").split("").map((x, j) => (
                    <AppText
                      key={j}
                      style={[
                        s.formDot,
                        x === "W" ? s.formW : x === "D" ? s.formD : s.formL,
                      ]}
                    >
                      {x}
                    </AppText>
                  ))}
                </View>
              </Pressable>
            ))}
            <View style={s.infoCard}>
              <AppText style={s.h2}>Matchday essentials</AppText>
              <AppText style={s.body}>
                Verified line-ups, score events, cards and substitutions will
                appear here.
              </AppText>
            </View>
          </>
        )}
        {tab === "Squads" && (
          <>
            <View style={s.modeSwitch}>
              {[match[1], match[2]].map((n) => (
                <Pressable
                  key={n}
                  onPress={() => {
                    setSide(n);
                    setSquadGroup("Starting XI");
                  }}
                  style={[s.modeButton, side === n && s.modeActive]}
                >
                  <AppText style={s.buttonText}>{n}</AppText>
                </Pressable>
              ))}
            </View>
            {lineup ? (
              <>
                <View
                  style={[
                    s.lineupStatus,
                    lineup.exactMatch
                      ? s.lineupStatusConfirmed
                      : s.lineupStatusReported,
                  ]}
                >
                  <Ionicons
                    name={
                      lineup.exactMatch ? "checkmark-circle" : "radio-outline"
                    }
                    size={21}
                    color={lineup.exactMatch ? C.green : C.gold}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText style={s.lineupStatusTitle}>
                      {lineup.exactMatch
                        ? "Reported for this fixture"
                        : "Latest reported line-up"}
                    </AppText>
                    <AppText style={s.lineupStatusCopy}>
                      {lineup.exactMatch
                        ? lineup.context
                        : `${lineup.context} · not yet confirmed for this fixture`}
                    </AppText>
                  </View>
                </View>
                <View style={s.lineupHeadingRow}>
                  <View style={{ flex: 1 }}>
                    <AppText style={s.h2}>{side}</AppText>
                    <AppText style={s.meta}>
                      {lineup.starting.length} starters ·{" "}
                      {lineup.substitutes.length} substitutes
                    </AppText>
                  </View>
                </View>
                <View style={s.modeSwitch}>
                  {["Starting XI", "Substitutes"].map((group) => (
                    <Pressable
                      key={group}
                      onPress={() => setSquadGroup(group)}
                      style={[
                        s.modeButton,
                        squadGroup === group && s.modeActive,
                      ]}
                    >
                      <AppText style={s.buttonText}>{group}</AppText>
                    </Pressable>
                  ))}
                </View>
                {(squadGroup === "Starting XI"
                  ? lineup.starting
                  : lineup.substitutes
                ).map((p, index) => (
                  <Pressable
                    style={({ pressed }) => [
                      s.playerRow,
                      pressed && s.playerRowPressed,
                    ]}
                    key={`${squadGroup}-${p.name}`}
                    onPress={() => setSelectedPlayer(p)}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ${p.name} profile`}
                  >
                    <View style={s.playerAvatar}>
                      {playerImages[p.name] ? (
                        <Image
                          source={playerImages[p.name]}
                          style={s.playerRowPhoto}
                        />
                      ) : (
                        <AppText style={s.lineupOrdinal}>
                          {String(index + 1).padStart(2, "0")}
                        </AppText>
                      )}
                    </View>
                    <View style={{ flex: 1 }}>
                      <View style={s.playerNameLine}>
                        <AppText style={s.team}>{p.name}</AppText>
                        {lineup.captain === p.name ? (
                          <View style={s.captainChip}>
                            <AppText style={s.captainChipText}>C</AppText>
                          </View>
                        ) : null}
                      </View>
                      <AppText style={s.meta}>
                        {squadGroup === "Starting XI"
                          ? "Starting XI"
                          : "Substitute"}
                        {p.number !== "–" ? ` · #${p.number}` : ""}
                      </AppText>
                    </View>
                    {p.nation ? (
                      <AppText style={s.nationFlag}>{p.nation}</AppText>
                    ) : null}
                    <Ionicons
                      name="chevron-forward"
                      size={18}
                      color={C.muted}
                    />
                  </Pressable>
                ))}
                {squadGroup === "Substitutes" && !lineup.substitutes.length ? (
                  <View style={s.emptyState}>
                    <AppText style={s.team}>Substitutes not supplied</AppText>
                    <AppText style={s.meta}>
                      This report only contained the starting XI.
                    </AppText>
                  </View>
                ) : null}
                {lineup.coach ? (
                  <View style={s.coachRow}>
                    <Ionicons
                      name="clipboard-outline"
                      size={20}
                      color={C.red}
                    />
                    <View>
                      <AppText style={s.meta}>HEAD COACH</AppText>
                      <AppText style={s.team}>{lineup.coach}</AppText>
                    </View>
                  </View>
                ) : null}
              </>
            ) : (
              <View style={s.emptyState}>
                <AppText style={s.team}>No reported line-up yet</AppText>
                <AppText style={s.meta}>
                  The verified team sheet will appear here when supplied.
                </AppText>
              </View>
            )}
          </>
        )}
        {tab === "Timeline" && (
          <>
            <View style={s.timelineHeader}>
              <View style={{ flex: 1 }}>
                <AppText style={s.h2}>Match timeline</AppText>
                <AppText style={s.body}>
                  Key events will appear here in match order.
                </AppText>
              </View>
              <View style={s.liveState}>
                <View
                  style={[
                    s.liveStateDot,
                    coverage?.status === "LIVE" && { backgroundColor: C.red },
                  ]}
                />
                <AppText style={s.liveStateText}>
                  {coverage?.status || "PRE-MATCH"}
                </AppText>
              </View>
            </View>
            <View style={s.timelineRail}>
              {timeline.map((event, index) => (
                <View style={s.timelineEvent} key={event.id || event.title}>
                  <View style={s.timelineTimeWrap}>
                    <AppText style={s.timelineTime}>{event.time}</AppText>
                  </View>
                  <View
                    style={[
                      s.timelineIcon,
                      event.active && s.timelineIconActive,
                    ]}
                  >
                    <Ionicons
                      name={event.icon}
                      size={17}
                      color={event.active ? "white" : C.muted}
                    />
                  </View>
                  <View
                    style={[
                      s.timelineEventCopy,
                      index === timeline.length - 1 && {
                        borderBottomWidth: 0,
                      },
                    ]}
                  >
                    <AppText style={s.team}>{event.title}</AppText>
                    <AppText style={s.body}>{event.copy}</AppText>
                  </View>
                </View>
              ))}
            </View>
            <View style={s.infoCard}>
              <AppText style={s.team}>Planned live event types</AppText>
              <AppText style={[s.body, { marginTop: 6 }]}>
                Goals, assists, yellow and red cards, substitutions, VAR,
                half-time, full-time and corrected events.
              </AppText>
            </View>
          </>
        )}
        {tab === "Match Stats" && (
          <>
            <AppText style={s.h2}>Match statistics</AppText>
            {coverage?.stats?.length ? (
              <>
                <View style={s.matchStatTeams}>
                  <AppText style={s.team}>{match[1]}</AppText>
                  <AppText style={s.meta}>MATCH</AppText>
                  <AppText style={s.team}>{match[2]}</AppText>
                </View>
                {coverage.stats.map((stat) => (
                  <View style={s.compareRow} key={stat.label}>
                    <AppText style={s.compareValue}>{stat.home}</AppText>
                    <AppText style={s.compareLabel}>{stat.label}</AppText>
                    <AppText style={s.compareValue}>{stat.away}</AppText>
                  </View>
                ))}
              </>
            ) : (
              <View style={s.emptyState}>
                <Ionicons name="stats-chart" size={28} color={C.muted} />
                <AppText style={s.team}>Match stats begin at kick-off</AppText>
                <AppText style={s.meta}>
                  Possession, shots, corners, fouls, offsides and saves will
                  update from the verified live feed.
                </AppText>
              </View>
            )}
          </>
        )}
        {tab === "Players" && (
          <>
            <AppText style={s.h2}>Goals & discipline</AppText>
            {coverage?.events?.some((event) =>
              [
                "goal",
                "own_goal",
                "penalty",
                "yellow_card",
                "red_card",
              ].includes(event.type),
            ) ? (
              coverage.events
                .filter((event) =>
                  [
                    "goal",
                    "own_goal",
                    "penalty",
                    "yellow_card",
                    "red_card",
                  ].includes(event.type),
                )
                .map((event) => (
                  <View style={s.matchPlayerEvent} key={event.id}>
                    <View
                      style={[
                        s.matchEventIcon,
                        event.type === "red_card" && { backgroundColor: C.red },
                        event.type === "yellow_card" && {
                          backgroundColor: C.gold,
                        },
                      ]}
                    >
                      <Ionicons
                        name={
                          event.type?.includes("card") ? "card" : "football"
                        }
                        size={17}
                        color={event.type?.includes("card") ? C.white : C.ink}
                      />
                    </View>
                    <View style={{ flex: 1 }}>
                      <AppText style={s.team}>{event.player}</AppText>
                      <AppText style={s.meta}>
                        {event.team}
                        {event.assist ? ` · Assist: ${event.assist}` : ""}
                      </AppText>
                    </View>
                    <AppText style={s.eventMinute}>{event.minute}’</AppText>
                  </View>
                ))
            ) : (
              <View style={s.emptyState}>
                <Ionicons name="football-outline" size={28} color={C.muted} />
                <AppText style={s.team}>No player events yet</AppText>
                <AppText style={s.meta}>
                  Scorers, assists and cards will be linked to player profiles.
                </AppText>
              </View>
            )}
          </>
        )}
        {tab === "Vote" && (
          <>
            <AppText style={s.h2}>Man of the Match</AppText>
            {!isFinished ? (
              <View style={s.voteLocked}>
                <View style={s.voteLockIcon}>
                  <Ionicons name="lock-closed" size={22} color={C.white} />
                </View>
                <AppText style={s.team}>Voting opens at full-time</AppText>
                <AppText style={s.body}>
                  One verified account gets one vote. Voting closes 12 hours
                  after the final whistle.
                </AppText>
              </View>
            ) : (
              <>
                <AppText style={[s.body, { marginBottom: 14 }]}>
                  Choose the player who made the biggest impact.
                </AppText>
                {[
                  ...(homeLineup?.starting || []).map((player) => ({
                    ...player,
                    team: match[1],
                  })),
                  ...(awayLineup?.starting || []).map((player) => ({
                    ...player,
                    team: match[2],
                  })),
                ].map((player) => (
                  <Pressable
                    key={`${player.team}-${player.name}`}
                    style={[
                      s.votePlayer,
                      motmVote === `${player.team}-${player.name}` &&
                        s.votePlayerSelected,
                    ]}
                    onPress={() => setMotmVote(`${player.team}-${player.name}`)}
                  >
                    <TeamBadge name={player.team} size={32} />
                    <View style={{ flex: 1 }}>
                      <AppText style={s.team}>{player.name}</AppText>
                      <AppText style={s.meta}>{player.team}</AppText>
                    </View>
                    <Ionicons
                      name={
                        motmVote === `${player.team}-${player.name}`
                          ? "checkmark-circle"
                          : "ellipse-outline"
                      }
                      size={22}
                      color={
                        motmVote === `${player.team}-${player.name}`
                          ? C.green
                          : C.muted
                      }
                    />
                  </Pressable>
                ))}
                {motmVote ? (
                  <View style={s.voteConfirmation}>
                    <Ionicons
                      name="checkmark-circle"
                      size={20}
                      color={C.white}
                    />
                    <AppText style={s.primaryText}>Vote recorded</AppText>
                  </View>
                ) : null}
              </>
            )}
          </>
        )}
        {tab === "Table" && <TableView onClub={openClub} />}
        {tab === "Match Info" && (
          <>
            <AppText style={s.h2}>Match details</AppText>
            <View style={s.infoCard}>
              {[
                ["Kick-off", `${match[0]} at ${match[3]} CAT`],
                ["Stadium", match[4]],
                ["Competition", "Castle Lager Premier Soccer League"],
                ["Matchday", "23"],
              ].map((x) => (
                <View style={s.detailRow} key={x[0]}>
                  <AppText style={s.muted}>{x[0]}</AppText>
                  <AppText style={s.team}>{x[1]}</AppText>
                </View>
              ))}
            </View>
          </>
        )}
      </View>
    </ScrollView>
  );
}

const toolDetails = {
  "Live centre": [
    "Live score timeline",
    "Goals and cards",
    "Substitutions",
    "Match momentum",
  ],
  "Match reminders": [
    "15 minutes before",
    "Kick-off alert",
    "Half-time score",
    "Full-time result",
  ],
  "Add to calendar": [
    "Matchday 23",
    "Home fixtures",
    "Away fixtures",
    "All club fixtures",
  ],
  "Favourite club": [
    "Follow club news",
    "Pin fixtures",
    "Goal alerts",
    "Squad updates",
  ],
  "Venue map": [
    "Directions",
    "Parking",
    "Gate information",
    "Nearby transport",
  ],
  "Goal alerts": [
    "All goals",
    "Favourite club only",
    "Penalty alerts",
    "Final result",
  ],
  "Team news": ["Starting XI", "Bench", "Injuries", "Press conference"],
  Highlights: [
    "Match highlights",
    "Goals",
    "Key moments",
    "Post-match interviews",
  ],
  "Share fixture": ["Share card", "Copy fixture", "WhatsApp", "Match link"],
  "Offline matchday": [
    "Cache fixture",
    "Save squads",
    "Save table",
    "Low-data mode",
  ],
  Predictions: [
    "Pick winner",
    "Correct score",
    "First scorer",
    "Prediction league",
  ],
  "Player comparison": [
    "Choose player one",
    "Choose player two",
    "Compare season",
    "Save comparison",
  ],
  "Head-to-head": [
    "Previous meetings",
    "Recent form",
    "Home record",
    "Away record",
  ],
  "Ticket information": [
    "Ticket outlets",
    "Prices",
    "Matchday sales",
    "Stadium gates",
  ],
  "Travel planner": [
    "Start location",
    "Route options",
    "Travel time",
    "Share journey",
  ],
  "Fan polls": [
    "Player of the match",
    "Score prediction",
    "Best goal",
    "Club poll",
  ],
  "Line-up builder": [
    "Select formation",
    "Choose XI",
    "Pick captain",
    "Share line-up",
  ],
  "Injury centre": ["Unavailable", "Doubtful", "Returning", "Suspensions"],
  "Transfer tracker": [
    "Confirmed",
    "Rumours",
    "Released players",
    "Window summary",
  ],
  "Club directory": ["All clubs", "Grounds", "Squads", "Contact information"],
};
const matchdayFeatures = [
  ["radio", "Live centre"],
  ["alarm", "Match reminders"],
  ["calendar", "Add to calendar"],
  ["star", "Favourite club"],
  ["map", "Venue map"],
  ["notifications", "Goal alerts"],
  ["newspaper", "Team news"],
  ["play-circle", "Highlights"],
  ["share-social", "Share fixture"],
  ["cloud-offline", "Offline matchday"],
  ["analytics", "Predictions"],
  ["git-compare", "Player comparison"],
  ["repeat", "Head-to-head"],
  ["ticket", "Ticket information"],
  ["navigate", "Travel planner"],
  ["stats-chart", "Fan polls"],
  ["people", "Line-up builder"],
  ["medkit", "Injury centre"],
  ["swap-horizontal", "Transfer tracker"],
  ["shield", "Club directory"],
];

function FeaturePage({ tool, close }) {
  const [enabled, setEnabled] = useState([]);
  const rows = toolDetails[tool] || [
    "Overview",
    "Latest updates",
    "Saved items",
    "Settings",
  ];
  const toggle = (item) =>
    setEnabled((old) =>
      old.includes(item) ? old.filter((x) => x !== item) : [...old, item],
    );
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close} style={s.roundBack}>
          <Ionicons name="arrow-back" size={22} />
        </Pressable>
        <AppText style={[s.headerTitle, { flex: 1, marginLeft: 14 }]}>
          {tool.toUpperCase()}
        </AppText>
      </View>
      <View style={s.toolHero}>
        <Ionicons name="football" size={38} color="white" />
        <AppText style={s.toolHeroTitle}>{tool}</AppText>
        <AppText style={s.toolHeroCopy}>
          Set up now. Live services can connect to this structure without
          redesigning the screen.
        </AppText>
      </View>
      <View style={s.content}>
        {rows.map((item) => {
          const active = enabled.includes(item);
          return (
            <Pressable
              key={item}
              style={s.toolRow}
              onPress={() => toggle(item)}
            >
              <View style={[s.toolCheck, active && s.toolCheckActive]}>
                {active && <Ionicons name="checkmark" color="white" />}
              </View>
              <AppText style={[s.team, { flex: 1 }]}>{item}</AppText>
              <AppText style={s.meta}>{active ? "ON" : "OFF"}</AppText>
            </Pressable>
          );
        })}
        <Pressable
          style={[
            s.primary,
            { alignSelf: "stretch", justifyContent: "center" },
          ]}
          onPress={() => setEnabled(rows)}
        >
          <AppText style={s.primaryText}>Enable all</AppText>
        </Pressable>
      </View>
    </ScrollView>
  );
}

function ToolsHub({ close }) {
  const [tool, setTool] = useState(null);
  if (tool) return <FeaturePage tool={tool} close={() => setTool(null)} />;
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close} style={s.roundBack}>
          <Ionicons name="arrow-back" size={22} />
        </Pressable>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <AppText style={s.headerTitle}>MATCHDAY TOOLS</AppText>
          <AppText style={s.headerSub}>ALL FOOTBALL UTILITIES</AppText>
        </View>
      </View>
      <View style={s.content}>
        {matchdayFeatures.map(([icon, label]) => (
          <Pressable
            key={label}
            style={s.menuRow}
            onPress={() => setTool(label)}
          >
            <Ionicons name={icon} size={21} color={C.red} />
            <AppText style={[s.menuText, { marginLeft: 12 }]}>{label}</AppText>
            <Ionicons name="chevron-forward" color={C.muted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}

function ScorersPage({ close, openClub }) {
  const [selected, setSelected] = useState(null);
  if (selected) {
    const club = normalizeScorerTeam(selected.team);
    return (
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.subHeader}>
          <Pressable onPress={() => setSelected(null)} style={s.roundBack}>
            <Ionicons name="arrow-back" size={22} />
          </Pressable>
          <AppText style={[s.headerTitle, { flex: 1, marginLeft: 14 }]}>
            PLAYER
          </AppText>
        </View>
        <View style={s.scorerHero}>
          <View style={s.scorerAvatar}>
            <Ionicons name="person" size={46} color={C.red} />
          </View>
          <AppText style={s.clubHeroTitle}>{selected.name}</AppText>
          <Pressable onPress={() => openClub(club)} style={s.scorerClub}>
            <TeamBadge name={club} size={32} />
            <AppText style={s.team}>{club}</AppText>
          </Pressable>
        </View>
        <View style={s.content}>
          <View style={s.playerStatGrid}>
            <View>
              <AppText style={s.bigStat}>{selected.goals}</AppText>
              <AppText style={s.meta}>GOALS</AppText>
            </View>
            <View>
              <AppText style={s.bigStat}>{selected.rank}</AppText>
              <AppText style={s.meta}>SCORER RANK</AppText>
            </View>
            <View>
              <AppText style={s.bigStat}>22</AppText>
              <AppText style={s.meta}>MATCHDAY</AppText>
            </View>
          </View>
          <Pressable style={s.menuRow} onPress={() => setSelected(null)}>
            <AppText style={s.menuText}>View all 168 goal scorers</AppText>
            <Ionicons name="list" color={C.red} />
          </Pressable>
        </View>
      </ScrollView>
    );
  }
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.subHeader}>
        <Pressable onPress={close} style={s.roundBack}>
          <Ionicons name="arrow-back" size={22} />
        </Pressable>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <AppText style={s.headerTitle}>GOAL SCORERS</AppText>
          <AppText style={s.headerSub}>MATCHDAY 22 · 168 SCORERS</AppText>
        </View>
      </View>
      <View style={s.content}>
        <View style={s.scorerHead}>
          <AppText style={s.scorerRank}>#</AppText>
          <AppText style={s.scorerName}>PLAYER</AppText>
          <AppText style={s.scorerGoals}>GOALS</AppText>
        </View>
        {scorerRecords.map((player, index) => {
          const club = normalizeScorerTeam(player.team);
          return (
            <Pressable
              key={`${player.name}-${index}`}
              style={s.scorerRow}
              onPress={() => setSelected(player)}
            >
              <AppText style={s.scorerRank}>{player.rank}</AppText>
              <TeamBadge name={club} size={30} />
              <View style={s.scorerName}>
                <AppText style={s.team} numberOfLines={1}>
                  {player.name}
                </AppText>
                <AppText style={s.meta} numberOfLines={1}>
                  {club}
                </AppText>
              </View>
              <AppText style={s.scorerGoals}>{player.goals}</AppText>
              <Ionicons name="chevron-forward" size={16} color={C.muted} />
            </Pressable>
          );
        })}
        <AppText style={s.dataNote}>
          Source: Zim Football Data · Matchday 22 · scorer availability applies.
        </AppText>
      </View>
    </ScrollView>
  );
}

function SeasonV2() {
  const [tab, setTab] = useState("Matches");
  const [club, setClub] = useState(null);
  const [match, setMatch] = useState(null);
  const [tool, setTool] = useState(null);
  const [statsPage, setStatsPage] = useState(null);
  if (club)
    return (
      <ClubPage
        name={club}
        close={() => setClub(null)}
        openMatch={(fixture) => {
          setClub(null);
          setMatch(fixture);
        }}
      />
    );
  if (tool) return <FeaturePage tool={tool} close={() => setTool(null)} />;
  if (statsPage === "Goals")
    return <ScorersPage close={() => setStatsPage(null)} openClub={setClub} />;
  if (match)
    return (
      <MatchDetail
        match={match}
        close={() => setMatch(null)}
        openClub={setClub}
        openMatch={setMatch}
      />
    );
  const fixtureGroups = [
    [
      "Saturday 18 July",
      fixtures.filter((fixture) => fixture[0].startsWith("SAT")),
    ],
    [
      "Sunday 19 July",
      fixtures.filter((fixture) => fixture[0].startsWith("SUN")),
    ],
  ];
  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View style={s.seasonHead}>
        <BrandHeader title="2026 SEASON" />
        <AppText style={s.seasonTitle}>Season</AppText>
        <AppText style={s.heroBody}>Castle Lager Premier Soccer League</AppText>
      </View>
      <View style={s.tabs}>
        {["Matches", "Table", "Stats"].map((t) => (
          <Pressable
            onPress={() => setTab(t)}
            key={t}
            style={[s.tab, tab === t && s.tabActive]}
          >
            <AppText style={[s.tabText, tab === t && { color: C.ink }]}>
              {t}
            </AppText>
          </Pressable>
        ))}
      </View>
      <View style={s.content}>
        {tab === "Matches" && (
          <>
            <View style={s.week}>
              <Ionicons name="chevron-back" color="white" />
              <View>
                <AppText style={s.meta}>MATCHWEEK</AppText>
                <AppText style={s.weekNo}>23</AppText>
              </View>
              <Ionicons name="chevron-forward" color="white" />
            </View>
            {fixtureGroups.map(([day, dayFixtures]) => (
              <View key={day} style={s.fixtureGroup}>
                <AppText style={s.fixtureGroupTitle}>{day}</AppText>
                {dayFixtures.map((fixture) => (
                  <Pressable
                    style={s.fixtureAligned}
                    key={`${fixture[1]}-${fixture[2]}`}
                    onPress={() => setMatch(fixture)}
                  >
                    <AppText style={s.fixtureVenue}>{fixture[4]}</AppText>
                    <View style={s.fixtureGrid}>
                      <AppText style={s.fixtureHomeName} numberOfLines={1}>
                        {fixture[1]}
                      </AppText>
                      <View style={s.fixtureBadgeSlot}>
                        <TeamBadge
                          name={fixture[1]}
                          size={38}
                          onPress={() => setClub(fixture[1])}
                        />
                      </View>
                      <AppText style={s.fixtureKickoff}>{fixture[3]}</AppText>
                      <View style={s.fixtureBadgeSlot}>
                        <TeamBadge
                          name={fixture[2]}
                          size={38}
                          onPress={() => setClub(fixture[2])}
                        />
                      </View>
                      <AppText style={s.fixtureAwayName} numberOfLines={1}>
                        {fixture[2]}
                      </AppText>
                      <Ionicons
                        name="chevron-forward"
                        size={16}
                        color={C.muted}
                      />
                    </View>
                  </Pressable>
                ))}
              </View>
            ))}
          </>
        )}
        {tab === "Table" && <TableView onClub={setClub} />}
        {tab === "Stats" && (
          <>
            <Label>VERIFIED LEAGUE STATISTICS</Label>
            <AppText style={s.h2}>2026 leaders</AppText>
            {[
              ["football", "Goals", "Washington Navaya", "12"],
              ["swap-vertical", "Assists", "Open assists workspace", "→"],
              ["hand-left", "Clean sheets", "Open goalkeeper records", "→"],
              ["flash", "League goals", "Recorded scorer total", "385"],
            ].map((x) => (
              <Pressable
                style={s.leaderCard}
                key={x[1]}
                onPress={() =>
                  x[1] === "Goals" ? setStatsPage("Goals") : setTool(x[1])
                }
              >
                <Ionicons name={x[0]} size={22} color={C.red} />
                <View style={{ flex: 1 }}>
                  <AppText style={s.meta}>{x[1].toUpperCase()}</AppText>
                  <AppText style={s.team}>{x[2]}</AppText>
                </View>
                <AppText style={s.bigStat}>{x[3]}</AppText>
                <Ionicons name="chevron-forward" size={17} color={C.muted} />
              </Pressable>
            ))}
            <AppText style={s.dataNote}>
              Squads live on club pages. Statistics contains statistics only.
            </AppText>
          </>
        )}
      </View>
    </ScrollView>
  );
}

function Community({ close }) {
  const [tab, setTab] = useState("Discover");
  const [record, setRecord] = useState(false);
  return (
    <>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.subHeader}>
          <Pressable onPress={close}>
            <Ionicons name="arrow-back" size={23} />
          </Pressable>
          <View style={{ flex: 1, marginLeft: 15 }}>
            <AppText style={s.headerTitle}>COMMUNITY FOOTBALL</AppText>
            <AppText style={s.headerSub}>PLAY. RECORD. GET RANKED.</AppText>
          </View>
          <Ionicons name="add-circle-outline" size={25} />
        </View>
        <View style={s.darkHead}>
          <Label>GRASSROOTS ZIMBABWE</Label>
          <AppText style={s.heroTitle}>Find your{`\n`}next game.</AppText>
          <AppText style={[s.body, { color: "#aaa" }]}>
            Join a league or arrange a friendly with teams near you.
          </AppText>
          <View style={s.actionRow}>
            <Pressable style={s.primary} onPress={() => setRecord(true)}>
              <Ionicons name="camera" color="white" />
              <AppText style={s.primaryText}>Record result</AppText>
            </Pressable>
            <Pressable style={[s.primary, { backgroundColor: "#383838" }]}>
              <AppText style={s.primaryText}>Find friendly</AppText>
            </Pressable>
          </View>
        </View>
        <View style={s.tabs}>
          {["Discover", "Rankings", "My team"].map((t) => (
            <Pressable
              onPress={() => setTab(t)}
              key={t}
              style={[s.tab, tab === t && s.tabActive]}
            >
              <AppText style={s.tabText}>{t}</AppText>
            </Pressable>
          ))}
        </View>
        <View style={s.content}>
          {tab === "Discover" && (
            <>
              <Label>NEAR YOU</Label>
              <AppText style={s.h2}>Open leagues</AppText>
              {[
                ["Harare Social League", "Saturday · 12 teams"],
                ["Bulawayo Sunday League", "Sunday · 8 teams"],
                ["Chitungwiza Champions", "Saturday · 10 teams"],
              ].map((l) => (
                <View style={s.league} key={l[0]}>
                  <View style={s.leagueIcon}>
                    <AppText style={s.primaryText}>{initials(l[0])}</AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText style={s.team}>{l[0]}</AppText>
                    <AppText style={s.meta}>{l[1]}</AppText>
                  </View>
                  <Pressable style={s.join}>
                    <AppText style={s.buttonText}>Join</AppText>
                  </Pressable>
                </View>
              ))}
              <View style={s.friendly}>
                <Ionicons name="hand-left" color="white" size={26} />
                <AppText style={s.storyTitle}>Just looking for a game?</AppText>
                <AppText style={s.heroBody}>
                  Post your preferred day and area. Nearby teams can challenge
                  you.
                </AppText>
                <Pressable
                  style={[s.outlineButton, { backgroundColor: "white" }]}
                >
                  <AppText style={s.buttonText}>Post availability</AppText>
                </Pressable>
              </View>
            </>
          )}
          {tab === "Rankings" && (
            <>
              {[
                "Mbare City Boys",
                "Avondale Athletic",
                "Seke XI",
                "Greendale Social",
                "Highfield Lions",
              ].map((x, i) => (
                <View style={s.rankRow} key={x}>
                  <AppText style={s.rank}>0{i + 1}</AppText>
                  <View style={s.leagueIcon}>
                    <AppText style={s.primaryText}>{initials(x)}</AppText>
                  </View>
                  <View style={{ flex: 1 }}>
                    <AppText style={s.team}>{x}</AppText>
                    <AppText style={s.meta}>
                      {8 - (i % 2)} verified games
                    </AppText>
                  </View>
                  <AppText style={s.points}>{21 - i * 2}</AppText>
                </View>
              ))}
            </>
          )}
          {tab === "My team" && (
            <>
              <View style={s.teamPanel}>
                <View style={[s.leagueIcon, { backgroundColor: C.red }]}>
                  <AppText style={s.primaryText}>AS</AppText>
                </View>
                <Label>TEAM PROFILE</Label>
                <AppText style={s.h2White}>Avondale Social</AppText>
                <AppText style={s.meta}>Harare · Saturday & Sunday</AppText>
              </View>
              {[
                ["checkmark-circle", "Avondale 3 · 1 Greendale", "Verified"],
                ["alert-circle", "Avondale 2 · 2 Mbare", "Pending"],
              ].map((r) => (
                <View style={s.record} key={r[1]}>
                  <Ionicons
                    name={r[0]}
                    size={23}
                    color={r[2] === "Verified" ? C.green : "#c98300"}
                  />
                  <View style={{ flex: 1 }}>
                    <AppText style={s.team}>{r[1]}</AppText>
                    <AppText style={s.meta}>
                      {r[2] === "Verified"
                        ? "Confirmed by both captains"
                        : "Waiting for opponent"}
                    </AppText>
                  </View>
                  <AppText style={s.meta}>{r[2]}</AppText>
                </View>
              ))}
            </>
          )}
        </View>
      </ScrollView>
      <Modal
        transparent
        visible={record}
        animationType="slide"
        onRequestClose={() => setRecord(false)}
      >
        <View style={s.modalBack}>
          <View style={s.sheet}>
            <Label>MATCH RECORD</Label>
            <AppText style={s.h2}>Submit a result</AppText>
            <AppText style={s.body}>
              Both captains must confirm before rankings update.
            </AppText>
            <View style={s.score}>
              <View>
                <AppText style={s.meta}>HOME</AppText>
                <AppText style={s.team}>Avondale</AppText>
                <AppTextInput
                  defaultValue="2"
                  keyboardType="number-pad"
                  style={s.scoreInput}
                />
              </View>
              <AppText style={s.h2}>:</AppText>
              <View>
                <AppText style={s.meta}>AWAY</AppText>
                <AppText style={s.team}>Opponent</AppText>
                <AppTextInput
                  defaultValue="1"
                  keyboardType="number-pad"
                  style={s.scoreInput}
                />
              </View>
            </View>
            <Pressable style={s.evidence}>
              <Ionicons name="camera" size={22} />
              <View style={{ flex: 1 }}>
                <AppText style={s.team}>Add match evidence</AppText>
                <AppText style={s.meta}>
                  Photo, team sheet or short video
                </AppText>
              </View>
              <Ionicons name="add" />
            </Pressable>
            <AppText style={s.trust}>
              Opponent captain has 24 hours to confirm. Disagreements go to
              league admins with your evidence.
            </AppText>
            <Pressable style={s.wideButton} onPress={() => setRecord(false)}>
              <AppText style={s.primaryText}>Send for confirmation</AppText>
            </Pressable>
          </View>
        </View>
      </Modal>
    </>
  );
}
function More() {
  const [community, setCommunity] = useState(false);
  const [toolsHub, setToolsHub] = useState(false);
  if (community) return <Community close={() => setCommunity(false)} />;
  if (toolsHub) return <ToolsHub close={() => setToolsHub(false)} />;
  return (
    <ScrollView>
      <BrandHeader />
      <View style={[s.darkHead, { backgroundColor: C.red }]}>
        <Label>YOUR LEAGUE</Label>
        <AppText style={s.heroTitle}>Closer to{`\n`}the game.</AppText>
        <AppText style={s.heroBody}>
          From Castle PSL matchdays to your own weekend football.
        </AppText>
      </View>
      <View style={s.content}>
        {[
          [
            "people",
            "Community leagues",
            "Join leagues, find friendlies and get ranked",
          ],
          [
            "grid",
            "Matchday tools",
            "Alerts, calendar, predictions and supporter utilities",
          ],
          ["shield", "Castle PSL clubs", "Explore all 18 top-flight clubs"],
          ["people-circle", "Players", "Verified squads and profiles"],
          ["podium", "Full table", "2026 standings and form"],
          ["stats-chart", "Statistics", "Goals, assists and clean sheets"],
          ["swap-horizontal", "Transfers", "Confirmed club movements"],
          ["medkit", "Injuries", "Club-confirmed availability news"],
          ["videocam", "Video & audio", "Highlights and interviews"],
          ["radio", "Watch live", "Official broadcast links"],
          ["location", "Stadiums", "Venues across Zimbabwe"],
          ["notifications", "Notifications", "Choose your match alerts"],
          ["settings", "Settings", "Preferences and account"],
        ].map((x, i) => (
          <Pressable
            key={x[1]}
            onPress={() => {
              if (i === 0) setCommunity(true);
              if (i === 1) setToolsHub(true);
            }}
            style={[s.menu, i === 0 && s.menuFeatured]}
          >
            <Ionicons name={x[0]} size={23} color={C.red} />
            <View style={{ flex: 1 }}>
              <AppText style={s.team}>{x[1]}</AppText>
              <AppText style={s.meta}>{x[2]}</AppText>
            </View>
            <Ionicons name="chevron-forward" color={C.muted} />
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}
function AppLoader() {
  const spin = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0.82)).current;
  useEffect(() => {
    let loop;
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (!mounted || reduceMotion) {
        pulse.setValue(1);
        return;
      }
      loop = Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(pulse, {
              toValue: 1,
              duration: 650,
              useNativeDriver: true,
            }),
            Animated.timing(pulse, {
              toValue: 0.82,
              duration: 650,
              useNativeDriver: true,
            }),
          ]),
          Animated.timing(spin, {
            toValue: 1,
            duration: 1800,
            easing: Easing.linear,
            useNativeDriver: true,
          }),
        ]),
      );
      loop.start();
    });
    return () => {
      mounted = false;
      loop?.stop();
    };
  }, []);
  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });
  return (
    <View style={s.loader}>
      <StatusBar barStyle="light-content" />
      <Animated.View style={[s.loaderRing, { transform: [{ rotate }] }]} />
      <Animated.Image
        source={require("./assets/castle-psl.png")}
        style={[s.loaderLogo, { transform: [{ scale: pulse }] }]}
        resizeMode="contain"
      />
      <AppText style={s.loaderTitle}>CASTLE PSL</AppText>
      <AppText style={s.loaderSub}>ZIMBABWE · OUR LEAGUE</AppText>
      <View style={s.loaderTrack}>
        <Animated.View
          style={[s.loaderBar, { transform: [{ scaleX: pulse }] }]}
        />
      </View>
    </View>
  );
}

function App() {
  const [tab, setTab] = useState("Latest");
  const [ready, setReady] = useState(false);
  const [fontsLoaded] = useFonts({
    Archivo_400Regular,
    Archivo_500Medium,
    Archivo_600SemiBold,
    Archivo_700Bold,
    Archivo_800ExtraBold,
    Archivo_900Black,
  });
  useEffect(() => {
    const assets = [
      ...Object.values(clubLogos),
      require("./assets/castle-psl.png"),
      require("./assets/dynamos-match.jpg"),
      ...signingNews.map((n) => n.image),
    ];
    Promise.all([
      Asset.loadAsync(assets),
      new Promise((r) => setTimeout(r, 1300)),
    ]).finally(() => setReady(true));
  }, []);
  if (!ready || !fontsLoaded) return <AppLoader />;
  const screens = {
    Latest: <Latest />,
    Fantasy: <FantasyV2 />,
    Season: <SeasonV2 />,
    More: <More />,
  };
  return (
    <SafeAreaView style={s.safe}>
      <StatusBar barStyle="dark-content" />
      <View style={{ flex: 1 }}>{screens[tab]}</View>
      <View style={s.bottomNav}>
        {[
          ["Latest", "newspaper"],
          ["Fantasy", "trophy"],
          ["Season", "calendar"],
          ["More", "ellipsis-horizontal"],
        ].map((x) => (
          <Pressable key={x[0]} onPress={() => setTab(x[0])} style={s.navItem}>
            <Ionicons
              name={x[1]}
              size={22}
              color={tab === x[0] ? C.red : C.muted}
            />
            <AppText style={[s.navText, tab === x[0] && { color: C.red }]}>
              {x[0]}
            </AppText>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe: { flex: 1, backgroundColor: C.cream },
  header: {
    height: 70,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  logo: {
    width: 36,
    height: 42,
    backgroundColor: C.red,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ skewX: "-7deg" }],
  },
  logoText: { color: "white", fontSize: 26, fontFamily: F.black },
  pslLogo: { width: 48, height: 52 },
  clubLogo: { width: 38, height: 42 },
  headerTitle: { fontSize: 18, fontFamily: F.black, letterSpacing: -0.35 },
  headerSub: {
    fontSize: 8,
    color: C.muted,
    letterSpacing: 0.8,
    fontFamily: F.semibold,
  },
  hero: {
    height: 465,
    marginHorizontal: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  heroImage: { width: "100%", height: "100%" },
  heroShade: { ...StyleSheet.absoluteFillObject, backgroundColor: "#0006" },
  heroCopy: { position: "absolute", left: 20, right: 20, bottom: 20 },
  label: {
    fontSize: 10,
    fontFamily: F.bold,
    letterSpacing: 1.15,
    color: C.red,
  },
  heroTitle: {
    fontSize: 48,
    lineHeight: 44,
    color: "white",
    fontFamily: F.black,
    letterSpacing: -1.8,
    marginVertical: 10,
  },
  heroBody: { color: "#F4F4F0", fontSize: 13, lineHeight: 19, maxWidth: 290 },
  primary: {
    alignSelf: "flex-start",
    marginTop: 14,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    backgroundColor: C.red,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  primaryText: { color: "white", fontFamily: F.bold, fontSize: 12 },
  next: {
    margin: 12,
    padding: 16,
    borderRadius: 12,
    backgroundColor: C.ink,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  nextTitle: { color: "white", fontFamily: F.bold, fontSize: 15, marginTop: 6 },
  liveSection: {
    marginTop: 12,
    paddingVertical: 16,
    backgroundColor: "#F0F0ED",
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  liveSectionHead: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  liveTitleLine: { flexDirection: "row", alignItems: "center", gap: 9 },
  liveDot: { width: 9, height: 9, borderRadius: 5, backgroundColor: "#B9B9B5" },
  liveDotActive: { backgroundColor: C.red },
  liveSectionTitle: { color: C.ink, fontSize: 18, fontFamily: F.extra },
  liveCount: {
    color: C.red,
    fontSize: 9,
    fontFamily: F.bold,
    letterSpacing: 0.7,
  },
  matchdayLabel: {
    color: C.muted,
    fontSize: 9,
    fontFamily: F.bold,
    letterSpacing: 0.7,
  },
  liveRail: { paddingHorizontal: 16, gap: 10 },
  liveMatchCard: {
    width: 302,
    minHeight: 176,
    backgroundColor: C.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: C.line,
  },
  liveMatchCardActive: { borderColor: C.red },
  liveMatchCardPressed: {
    backgroundColor: "#F7F7F4",
    transform: [{ scale: 0.99 }],
  },
  liveMatchTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  liveStatusLine: { flexDirection: "row", alignItems: "center", gap: 6 },
  liveMinute: { color: C.red, fontSize: 10, fontFamily: F.bold },
  upcomingStatus: { color: C.muted },
  livePulse: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.red },
  liveMatchup: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  liveClubSide: {
    width: 82,
    alignItems: "center",
    gap: 8,
  },
  liveTeamName: {
    color: C.ink,
    fontSize: 11,
    lineHeight: 14,
    fontFamily: F.bold,
    textAlign: "center",
  },
  liveScoreBox: {
    minWidth: 80,
    minHeight: 58,
    borderRadius: 10,
    backgroundColor: "#F0F0ED",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
  liveScoreBoxActive: { backgroundColor: C.red },
  liveScore: {
    color: C.ink,
    fontSize: 18,
    fontFamily: F.black,
    fontVariant: ["tabular-nums"],
  },
  liveScoreActiveText: { color: C.white },
  liveScoreSub: {
    color: C.muted,
    fontSize: 8,
    fontFamily: F.bold,
    marginTop: 2,
  },
  liveVenue: {
    maxWidth: 145,
    color: C.muted,
    fontSize: 8,
    textAlign: "right",
  },
  muted: { fontSize: 10, color: C.muted, fontFamily: F.medium },
  content: { paddingHorizontal: 16, paddingVertical: 20 },
  h2: {
    fontSize: 26,
    lineHeight: 31,
    fontFamily: F.black,
    letterSpacing: -0.55,
    marginTop: 4,
    marginBottom: 14,
  },
  h2White: {
    fontSize: 28,
    fontFamily: F.black,
    color: "white",
    marginVertical: 5,
  },
  newsImage: { height: 190, width: "100%", borderRadius: 15, marginBottom: 14 },
  signingCard: {
    backgroundColor: "white",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 14,
    borderWidth: 1,
    borderColor: C.line,
  },
  signingImage: { width: "100%", height: 265, resizeMode: "cover" },
  signingCopy: { padding: 14 },
  storyTitle: {
    fontSize: 22,
    lineHeight: 25,
    fontFamily: F.extra,
    color: C.ink,
    marginVertical: 6,
  },
  body: { fontSize: 13, color: C.muted, lineHeight: 19 },
  storyRow: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  storyThumb: {
    width: 82,
    borderRadius: 12,
    backgroundColor: C.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  rowTitle: { fontSize: 16, fontFamily: F.bold, lineHeight: 20, marginTop: 4 },
  meta: {
    fontSize: 9,
    color: C.muted,
    letterSpacing: 0.45,
    fontFamily: F.medium,
  },
  darkHead: { backgroundColor: C.ink, padding: 22 },
  stats: {
    borderTopWidth: 1,
    borderColor: "#444",
    paddingTop: 16,
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: { color: "white", fontSize: 20, fontWeight: "900", marginTop: 3 },
  pitch: {
    height: 400,
    backgroundColor: "#23864e",
    position: "relative",
    borderWidth: 2,
    borderColor: "#ffffff55",
    margin: 14,
  },
  half: {
    position: "absolute",
    top: "50%",
    width: "100%",
    borderTopWidth: 2,
    borderColor: "#ffffff55",
  },
  player: { position: "absolute", width: 60, alignItems: "center" },
  shirt: {
    height: 44,
    width: 38,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  shirtText: { fontSize: 8, fontWeight: "900" },
  playerName: {
    backgroundColor: "#111",
    color: "white",
    fontSize: 8,
    padding: 3,
    fontWeight: "700",
  },
  wideButton: {
    backgroundColor: C.red,
    borderRadius: 30,
    padding: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  outlineButton: {
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 30,
    padding: 13,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: 8,
    marginBottom: 8,
  },
  buttonText: { fontSize: 12, fontFamily: F.bold },
  tabs: {
    height: 50,
    flexDirection: "row",
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 3,
    borderColor: "transparent",
  },
  tabActive: { borderColor: C.red },
  tabText: { fontSize: 12, fontFamily: F.semibold, color: C.muted },
  week: {
    backgroundColor: C.ink,
    borderRadius: 15,
    padding: 13,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  weekNo: {
    color: "white",
    fontSize: 24,
    fontFamily: F.black,
    textAlign: "center",
  },
  fixture: { paddingVertical: 16, borderBottomWidth: 1, borderColor: C.line },
  fixtureMeta: { flexDirection: "row", justifyContent: "space-between" },
  fixtureTeams: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 12,
  },
  team: { fontSize: 13, lineHeight: 18, fontFamily: F.bold },
  badge: {
    width: 32,
    height: 36,
    backgroundColor: "white",
    borderWidth: 3,
    borderColor: C.red,
    alignItems: "center",
    justifyContent: "center",
  },
  time: { fontSize: 12, fontFamily: F.black, fontVariant: ["tabular-nums"] },
  tableRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  tableHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 10,
    color: C.muted,
  },
  col: { width: 28, textAlign: "center", fontSize: 9, color: C.muted },
  dataNote: { fontSize: 9, lineHeight: 14, color: C.muted, marginVertical: 14 },
  pos: { width: 20, fontFamily: F.black, fontVariant: ["tabular-nums"] },
  points: { fontSize: 16, fontFamily: F.black, fontVariant: ["tabular-nums"] },
  statCard: {
    backgroundColor: "white",
    padding: 14,
    borderRadius: 14,
    marginBottom: 9,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rank: { fontSize: 25, fontWeight: "900", color: "#bbb" },
  bigStat: { fontSize: 27, fontWeight: "900" },
  subHeader: {
    height: 66,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
  },
  actionRow: { flexDirection: "row", gap: 8 },
  league: {
    padding: 12,
    backgroundColor: "white",
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  leagueIcon: {
    width: 44,
    height: 44,
    borderRadius: 11,
    backgroundColor: C.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  join: {
    borderWidth: 1,
    borderColor: C.line,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 13,
  },
  friendly: {
    marginTop: 14,
    padding: 18,
    borderRadius: 15,
    backgroundColor: C.red,
  },
  friendly: {
    marginTop: 14,
    padding: 18,
    borderRadius: 15,
    backgroundColor: C.red,
  },
  rankRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  teamPanel: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: C.ink,
    marginBottom: 18,
  },
  record: {
    padding: 13,
    borderRadius: 13,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    gap: 9,
    marginBottom: 8,
  },
  modalBack: { flex: 1, backgroundColor: "#0008", justifyContent: "flex-end" },
  sheet: {
    padding: 20,
    paddingBottom: 30,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: C.cream,
  },
  score: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginVertical: 16,
  },
  scoreInput: {
    backgroundColor: "white",
    borderRadius: 10,
    fontSize: 24,
    fontWeight: "900",
    textAlign: "center",
    padding: 8,
    marginTop: 8,
  },
  evidence: {
    padding: 14,
    borderRadius: 13,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: "#aaa",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  trust: { fontSize: 9, color: C.muted, lineHeight: 14, marginVertical: 14 },
  menu: {
    minHeight: 65,
    borderBottomWidth: 1,
    borderColor: C.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  menuFeatured: {
    backgroundColor: "white",
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  bottomNav: {
    height: 68,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: C.line,
    flexDirection: "row",
  },
  navItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 5,
    minHeight: 48,
  },
  navText: { fontSize: 10, color: C.muted, fontFamily: F.semibold },
  emptyBadge: {
    borderWidth: 1.5,
    borderColor: "#c9c8c3",
    borderRadius: 999,
    backgroundColor: "#eeece7",
  },
  loader: {
    flex: 1,
    backgroundColor: C.red,
    alignItems: "center",
    justifyContent: "center",
  },
  loaderRing: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    borderWidth: 2,
    borderColor: "#ffffff33",
    borderTopColor: "white",
  },
  loaderLogo: { width: 96, height: 110 },
  loaderTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginTop: 34,
  },
  loaderSub: {
    color: "#ffffffaa",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 2,
    marginTop: 6,
  },
  loaderTrack: {
    width: 120,
    height: 3,
    backgroundColor: "#ffffff30",
    borderRadius: 9,
    marginTop: 26,
    overflow: "hidden",
  },
  loaderBar: {
    width: "100%",
    height: 3,
    backgroundColor: "white",
    borderRadius: 9,
  },
  seasonHead: { backgroundColor: C.red, paddingBottom: 26 },
  seasonTitle: {
    fontSize: 40,
    lineHeight: 44,
    fontFamily: F.black,
    letterSpacing: -1.2,
    color: "white",
    paddingHorizontal: 18,
    marginTop: 10,
  },
  modeSwitch: {
    flexDirection: "row",
    backgroundColor: "#e9e5e8",
    borderRadius: 12,
    padding: 4,
    marginBottom: 14,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 9,
    alignItems: "center",
    borderRadius: 9,
  },
  modeActive: { backgroundColor: "white" },
  cleanTableHead: {
    height: 36,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  cleanTableRow: {
    height: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    borderBottomWidth: 1,
    borderColor: "#ebeae6",
  },
  posCell: {
    width: 44,
    textAlign: "center",
    fontSize: 10,
    fontFamily: F.bold,
    color: C.muted,
    fontVariant: ["tabular-nums"],
  },
  topPos: { color: C.green },
  dropPos: { color: C.red },
  clubHead: { width: 210, fontSize: 9, color: C.muted },
  clubCell: {
    width: 210,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  clubName: { flex: 1, fontSize: 12, fontFamily: F.bold },
  numCell: {
    width: 48,
    textAlign: "center",
    fontSize: 11,
    fontFamily: F.medium,
    fontVariant: ["tabular-nums"],
  },
  formHead: { width: 122, textAlign: "center", fontSize: 9 },
  formCell: {
    width: 122,
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 3,
  },
  formDot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    textAlign: "center",
    fontSize: 7,
    lineHeight: 16,
    color: "white",
    fontWeight: "900",
  },
  formW: { backgroundColor: C.green },
  formD: { backgroundColor: "#888" },
  formL: { backgroundColor: C.red },
  clubHero: {
    backgroundColor: "white",
    alignItems: "center",
    padding: 28,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  clubHeroTitle: {
    fontSize: 30,
    fontFamily: F.black,
    letterSpacing: -0.7,
    marginTop: 12,
  },
  clubNumbers: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-around",
    textAlign: "center",
    marginTop: 24,
    paddingTop: 18,
    borderTopWidth: 1,
    borderColor: C.line,
  },
  playerRow: {
    minHeight: 64,
    backgroundColor: "white",
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 12,
    marginBottom: 7,
    borderWidth: 1,
    borderColor: C.line,
  },
  playerRowPressed: {
    backgroundColor: "#F0F0EC",
    transform: [{ scale: 0.992 }],
  },
  lineupStatus: {
    minHeight: 68,
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 20,
    borderWidth: 1,
  },
  lineupStatusConfirmed: {
    backgroundColor: "#EDF7F1",
    borderColor: "#B8DCC8",
  },
  lineupStatusReported: {
    backgroundColor: "#FFF8E6",
    borderColor: "#EAD08B",
  },
  lineupStatusTitle: { fontSize: 12, fontFamily: F.bold, color: C.ink },
  lineupStatusCopy: {
    fontSize: 10,
    lineHeight: 15,
    color: C.muted,
    marginTop: 2,
  },
  lineupHeadingRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 16,
  },
  lineupOrdinal: {
    fontSize: 11,
    fontFamily: F.bold,
    color: C.muted,
    fontVariant: ["tabular-nums"],
  },
  playerNameLine: { flexDirection: "row", alignItems: "center", gap: 7 },
  captainChip: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: C.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  captainChipText: { color: C.white, fontSize: 9, fontFamily: F.black },
  nationFlag: { fontSize: 18 },
  coachRow: {
    minHeight: 64,
    marginTop: 12,
    paddingHorizontal: 14,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: C.line,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  playerAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#EFEFEC",
    alignItems: "center",
    justifyContent: "center",
  },
  emptyState: {
    padding: 24,
    backgroundColor: "white",
    borderRadius: 14,
    alignItems: "center",
    gap: 8,
    marginBottom: 18,
  },
  smallPill: {
    backgroundColor: "#ece9eb",
    borderRadius: 20,
    paddingVertical: 9,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  matchHero: {
    backgroundColor: C.red,
    minHeight: 190,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 16,
    paddingVertical: 24,
  },
  matchSide: { width: 115, alignItems: "center", gap: 8 },
  matchTeam: {
    fontSize: 13,
    fontFamily: F.extra,
    color: "white",
    textAlign: "center",
  },
  kickoff: {
    backgroundColor: C.white,
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 15,
    alignItems: "center",
  },
  kickoffText: {
    fontSize: 24,
    fontFamily: F.black,
    fontVariant: ["tabular-nums"],
    color: C.ink,
  },
  matchMeta: {
    textAlign: "center",
    fontSize: 10,
    color: C.muted,
    lineHeight: 17,
    backgroundColor: C.white,
    padding: 15,
    color: C.muted,
  },
  matchTabs: {
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  matchTab: {
    paddingHorizontal: 10,
    paddingVertical: 14,
    borderBottomWidth: 3,
    borderColor: "transparent",
  },
  matchTabActive: { borderColor: C.red },
  timelineHeader: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 18,
  },
  liveState: {
    minHeight: 32,
    borderRadius: 16,
    backgroundColor: "#EEEDEA",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
  },
  liveStateDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: C.gold,
  },
  liveStateText: { fontSize: 8, fontFamily: F.bold, letterSpacing: 0.6 },
  timelineRail: {
    backgroundColor: C.white,
    borderRadius: 12,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: C.line,
  },
  timelineEvent: { minHeight: 84, flexDirection: "row", alignItems: "stretch" },
  timelineTimeWrap: { width: 52, paddingTop: 22 },
  timelineTime: {
    fontSize: 10,
    fontFamily: F.bold,
    color: C.muted,
    fontVariant: ["tabular-nums"],
  },
  timelineIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#EEEDEA",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 14,
  },
  timelineIconActive: { backgroundColor: C.green },
  timelineEventCopy: {
    flex: 1,
    marginLeft: 12,
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderColor: C.line,
    gap: 3,
  },
  formTeam: {
    height: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  infoCard: {
    backgroundColor: "white",
    borderRadius: 14,
    padding: 16,
    marginTop: 16,
  },
  compareRow: {
    minHeight: 56,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  compareValue: {
    fontSize: 16,
    fontFamily: F.black,
    width: 50,
    textAlign: "center",
  },
  compareLabel: { flex: 1, textAlign: "center", fontSize: 12, color: C.muted },
  matchStatTeams: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  matchPlayerEvent: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    gap: 11,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  matchEventIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ECECEA",
    alignItems: "center",
    justifyContent: "center",
  },
  eventMinute: {
    minWidth: 38,
    textAlign: "right",
    fontSize: 13,
    fontFamily: F.black,
    fontVariant: ["tabular-nums"],
  },
  voteLocked: {
    padding: 24,
    borderRadius: 12,
    backgroundColor: C.white,
    alignItems: "center",
    gap: 9,
    borderWidth: 1,
    borderColor: C.line,
  },
  voteLockIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: C.ink,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 4,
  },
  votePlayer: {
    minHeight: 62,
    paddingHorizontal: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    backgroundColor: C.white,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  votePlayerSelected: { backgroundColor: "#EDF7F1" },
  voteConfirmation: {
    marginTop: 14,
    minHeight: 48,
    borderRadius: 10,
    backgroundColor: C.green,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  fixtureDate: {
    fontSize: 8,
    color: C.muted,
    textAlign: "center",
    marginBottom: 11,
    textTransform: "uppercase",
    letterSpacing: 0.7,
  },
  fixtureLine: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  fixtureClub: {
    width: "40%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  fixtureName: { fontSize: 11, fontWeight: "800", maxWidth: 86 },
  fixtureTime: {
    width: "18%",
    textAlign: "center",
    fontSize: 15,
    fontWeight: "900",
  },
  fixtureArrow: { position: "absolute", right: 6, bottom: 25 },
  fixtureGroup: { marginTop: 22 },
  fixtureGroupTitle: {
    fontSize: 20,
    fontFamily: F.extra,
    letterSpacing: -0.4,
    marginBottom: 4,
  },
  fixtureAligned: {
    minHeight: 92,
    justifyContent: "center",
    borderBottomWidth: 1,
    borderColor: C.line,
    paddingVertical: 11,
  },
  fixtureVenue: {
    color: C.muted,
    fontSize: 8,
    fontWeight: "700",
    textAlign: "center",
    textTransform: "uppercase",
    letterSpacing: 0.6,
    marginBottom: 9,
  },
  fixtureGrid: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
  },
  fixtureHomeName: {
    flex: 1,
    minWidth: 0,
    textAlign: "right",
    paddingRight: 8,
    fontSize: 11,
    fontFamily: F.bold,
  },
  fixtureAwayName: {
    flex: 1,
    minWidth: 0,
    textAlign: "left",
    paddingLeft: 8,
    fontSize: 11,
    fontFamily: F.bold,
  },
  fixtureBadgeSlot: {
    width: 46,
    height: 42,
    alignItems: "center",
    justifyContent: "center",
  },
  fixtureKickoff: {
    width: 58,
    textAlign: "center",
    fontSize: 15,
    fontFamily: F.black,
    fontVariant: ["tabular-nums"],
  },
  featureGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  featureTile: {
    width: "48%",
    minHeight: 72,
    backgroundColor: "white",
    borderRadius: 13,
    padding: 12,
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: C.line,
  },
  actionToast: {
    backgroundColor: C.green,
    borderRadius: 12,
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  leaderCard: {
    height: 72,
    backgroundColor: "white",
    borderRadius: 14,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 9,
  },
  roundBack: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#ece9eb",
    alignItems: "center",
    justifyContent: "center",
  },
  fantasyHeader: { backgroundColor: "#cf1720", padding: 12, paddingBottom: 22 },
  fantasyModeSwitch: {
    flexDirection: "row",
    backgroundColor: "#8f1016",
    borderRadius: 12,
    padding: 4,
  },
  fantasyModeButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 10,
    borderRadius: 9,
  },
  fantasyModeActive: { backgroundColor: "white" },
  fantasyModeText: { color: "white", fontWeight: "800", fontSize: 12 },
  fantasyHeroCopy: { paddingTop: 24 },
  fantasyHeroTitle: { color: "white", fontSize: 38, fontWeight: "900" },
  fantasyHeroBody: { color: "#ffd9db", fontSize: 12, marginTop: 4 },
  managerLine: {
    marginTop: 22,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: "#ffffff45",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  managerBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.ink,
    alignItems: "center",
    justifyContent: "center",
  },
  fantasyTeamName: { color: "white", fontSize: 17, fontWeight: "900" },
  fantasyMetrics: {
    flexDirection: "row",
    justifyContent: "space-around",
    textAlign: "center",
    paddingTop: 18,
  },
  fantasyMetricNumber: {
    color: "white",
    fontSize: 30,
    fontWeight: "900",
    textAlign: "center",
  },
  fantasyManage: {
    marginTop: 20,
    minHeight: 48,
    borderRadius: 12,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
  },
  fantasyMenuRow: {
    height: 58,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  fantasyInfoHero: {
    backgroundColor: C.red,
    borderRadius: 14,
    padding: 22,
    marginBottom: 16,
  },
  fantasyInfoTitle: {
    color: "white",
    fontSize: 28,
    fontWeight: "900",
    marginTop: 16,
  },
  fantasyInfoCopy: {
    color: "#ffd7d9",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
  },
  menuRow: {
    minHeight: 58,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  menuText: { flex: 1, fontSize: 13, fontWeight: "800" },
  fantasyScoreStrip: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    padding: 18,
    backgroundColor: "white",
  },
  fantasyScore: { fontSize: 26, fontWeight: "900", textAlign: "center" },
  fantasyScoreLabel: { fontSize: 8, color: C.muted, fontWeight: "800" },
  fantasyScoreMain: {
    backgroundColor: C.red,
    borderRadius: 12,
    paddingHorizontal: 25,
    paddingVertical: 12,
    alignItems: "center",
  },
  fantasyScoreMainNumber: { color: "white", fontSize: 34, fontWeight: "900" },
  fantasyPitch: {
    minHeight: 610,
    backgroundColor: "#128a4a",
    margin: 10,
    borderRadius: 14,
    paddingVertical: 18,
    justifyContent: "space-between",
    overflow: "hidden",
  },
  pitchBox: {
    position: "absolute",
    top: 0,
    left: 30,
    right: 30,
    height: 105,
    borderWidth: 2,
    borderColor: "#ffffffaa",
  },
  pitchCircle: {
    position: "absolute",
    top: 255,
    left: "38%",
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 2,
    borderColor: "#ffffffaa",
  },
  fantasyFormationRow: {
    minHeight: 125,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
    paddingHorizontal: 5,
  },
  fantasyPlayer: { width: 78, alignItems: "center" },
  fantasyPlayerCompact: { marginRight: 10 },
  kitTile: {
    width: 56,
    height: 56,
    borderRadius: 9,
    backgroundColor: "white",
    alignItems: "center",
    justifyContent: "center",
  },
  fantasyPlayerName: {
    width: "100%",
    backgroundColor: "white",
    color: C.ink,
    fontSize: 9,
    fontWeight: "900",
    paddingVertical: 3,
    paddingHorizontal: 3,
    textAlign: "center",
  },
  fantasyPoints: {
    width: "100%",
    backgroundColor: "#6f0010",
    color: "white",
    fontSize: 9,
    fontWeight: "900",
    textAlign: "center",
    paddingVertical: 3,
  },
  fantasyBench: { padding: 14, backgroundColor: "#d7f0df" },
  toolHero: {
    backgroundColor: C.red,
    padding: 24,
    minHeight: 180,
    justifyContent: "flex-end",
  },
  toolHeroTitle: {
    color: "white",
    fontSize: 34,
    fontWeight: "900",
    marginTop: 18,
  },
  toolHeroCopy: {
    color: "#ffd8da",
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    maxWidth: 310,
  },
  toolRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  toolCheck: {
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 2,
    borderColor: C.line,
    alignItems: "center",
    justifyContent: "center",
  },
  toolCheckActive: { backgroundColor: C.green, borderColor: C.green },
  scorerHead: {
    height: 38,
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  scorerRow: {
    minHeight: 62,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  scorerRank: {
    width: 34,
    textAlign: "center",
    fontSize: 11,
    fontWeight: "900",
  },
  scorerName: { flex: 1 },
  scorerGoals: {
    width: 46,
    textAlign: "center",
    fontSize: 15,
    fontWeight: "900",
  },
  scorerHero: { padding: 28, backgroundColor: "white", alignItems: "center" },
  scorerAvatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: "#f2e7e8",
    alignItems: "center",
    justifyContent: "center",
  },
  scorerClub: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 14,
  },
  playerStatGrid: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "white",
    borderRadius: 14,
    padding: 20,
    marginBottom: 14,
  },
  playerHero: {
    height: 322,
    backgroundColor: C.red,
    overflow: "hidden",
  },
  playerBack: {
    position: "absolute",
    top: 18,
    left: 16,
    zIndex: 3,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: C.redDark,
    alignItems: "center",
    justifyContent: "center",
  },
  followButton: {
    position: "absolute",
    top: 20,
    right: 16,
    zIndex: 3,
    minWidth: 78,
    height: 40,
    borderRadius: 20,
    backgroundColor: C.redDark,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 14,
  },
  followButtonActive: { backgroundColor: C.green },
  playerHeroPhoto: {
    position: "absolute",
    left: 0,
    bottom: 0,
    width: "47%",
    height: 225,
    borderTopRightRadius: 16,
  },
  playerSilhouette: {
    position: "absolute",
    left: 22,
    bottom: 0,
    width: 145,
    height: 190,
    alignItems: "center",
    justifyContent: "flex-end",
  },
  playerHeroCopy: {
    position: "absolute",
    left: "42%",
    right: 14,
    bottom: 30,
  },
  playerFirstName: {
    color: "white",
    fontSize: 21,
    fontFamily: F.medium,
    letterSpacing: -0.25,
  },
  playerLastName: {
    color: "white",
    fontSize: 31,
    lineHeight: 31,
    fontFamily: F.black,
    letterSpacing: -0.9,
  },
  playerClubLine: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 16,
  },
  playerClubText: {
    flex: 1,
    color: "white",
    fontSize: 11,
    fontFamily: F.semibold,
  },
  playerActions: {
    flexDirection: "row",
    gap: 8,
    padding: 10,
    backgroundColor: "white",
  },
  playerAction: {
    flex: 1,
    height: 46,
    borderRadius: 10,
    backgroundColor: C.ink,
    flexDirection: "row",
    gap: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  profileNotice: {
    marginHorizontal: 10,
    backgroundColor: C.green,
    padding: 12,
    borderRadius: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  playerTabs: {
    height: 58,
    flexDirection: "row",
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderColor: C.line,
    paddingHorizontal: 10,
  },
  playerTab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    borderBottomWidth: 3,
    borderColor: "transparent",
  },
  playerTabActive: { borderColor: C.red },
  playerOverviewGrid: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 22,
  },
  playerOverviewItem: {
    width: "50%",
    minHeight: 68,
    justifyContent: "center",
    paddingRight: 8,
  },
  nextMatchCard: {
    backgroundColor: "white",
    borderRadius: 12,
    paddingTop: 20,
    overflow: "hidden",
  },
  nextMatchTeams: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    paddingHorizontal: 8,
  },
  playerMatchRow: {
    minHeight: 66,
    backgroundColor: "white",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 10,
    borderBottomWidth: 1,
    borderColor: C.line,
  },
  playerRowPhoto: {
    width: 40,
    height: 40,
    borderRadius: 10,
  },
});
export default App;
