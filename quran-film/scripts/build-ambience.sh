#!/usr/bin/env bash
# يبني أصوات البيئة الطبيعية لكل مشهد (بدون أي موسيقى) في public/audio/amb-sN.mp3
# طبقات: نغمة قاعة المسجد الهادئة، هواء خارجي، دقات الساعة (المشهد 1)،
# وأي مؤثرات فولي موجودة في public/audio/sfx (تقليب صفحات، خطوات...)
set -euo pipefail
cd "$(dirname "$0")/.."
OUT=public/audio; SFX=public/audio/sfx; T=$(mktemp -d)

hall(){ ffmpeg -loglevel error -y -f lavfi -i "anoisesrc=color=brown:amplitude=0.5:duration=$1" -af "lowpass=f=260,highpass=f=40,aecho=0.8:0.6:120|260:0.25|0.15,volume=0.35" -ar 48000 -ac 2 "$2"; }
air(){ ffmpeg -loglevel error -y -f lavfi -i "anoisesrc=color=pink:amplitude=0.4:duration=$1" -af "bandpass=f=500:width_type=o:w=2.5,tremolo=f=0.12:d=0.55,volume=0.22" -ar 48000 -ac 2 "$2"; }
room(){ ffmpeg -loglevel error -y -f lavfi -i "anoisesrc=color=brown:amplitude=0.3:duration=$1" -af "lowpass=f=180,volume=0.25" -ar 48000 -ac 2 "$2"; }

# دقة ساعة واحدة
ffmpeg -loglevel error -y -f lavfi -i "sine=f=2600:d=0.012" -f lavfi -i "anoisesrc=color=white:amplitude=0.6:d=0.012" -filter_complex "[0][1]amix=2,highpass=f=1500,afade=t=out:st=0:d=0.012,volume=0.5,apad=pad_dur=0.02" -ar 48000 -ac 2 $T/tick.wav

# دقات منتظمة (9ث) ثم متسارعة (7ث)
ticks(){ # $1 out, list of times on stdin
  local inputs="" filt="" n=0
  while read -r t; do inputs="$inputs -i $T/tick.wav"; filt="$filt[$n]adelay=$(printf '%.0f' "$(echo "$t*1000" | bc)")|$(printf '%.0f' "$(echo "$t*1000" | bc)")[d$n];"; n=$((n+1)); done
  local mix=""; for i in $(seq 0 $((n-1))); do mix="$mix[d$i]"; done
  ffmpeg -loglevel error -y $inputs -filter_complex "$filt${mix}amix=inputs=$n:normalize=0,apad=whole_dur=$2" -ar 48000 -ac 2 "$1"
}
seq 0 1 15 | ticks $T/ticks_slow.wav 16
python3 -c "
t=9.0; d=0.9
while t<16: print(round(t,3)); t+=d; d=max(0.12,d*0.82)" | ticks $T/ticks_fast.wav 16

place(){ # يضع مؤثرًا من مجلد sfx إن وُجد: name start volume
  [ -f "$SFX/$1.wav" ] && echo "-i $SFX/$1.wav|$2|$3" || true
}

mixscene(){ # $1 scene id, $2 bed file, then extra "file|start|vol"
  local id=$1 bed=$2; shift 2
  local inputs="-i $bed" filt="" chain="[0]" n=1
  for e in "$@"; do [ -z "$e" ] && continue
    IFS='|' read -r inp st vol <<<"$e"
    inputs="$inputs $inp"; ms=$(printf '%.0f' "$(echo "$st*1000" | bc)")
    filt="$filt[$n]adelay=$ms|$ms,volume=$vol[e$n];"; chain="$chain[e$n]"; n=$((n+1))
  done
  ffmpeg -loglevel error -y $inputs -filter_complex "$filt${chain}amix=inputs=$n:normalize=0:duration=first,volume=3.2,alimiter=limit=0.7,afade=t=in:d=0.6,afade=t=out:st=$(echo "$(ffprobe -v error -show_entries format=duration -of csv=p=0 $bed) - 0.8" | bc):d=0.8" -b:a 192k "$OUT/amb-$id.mp3"
  echo "amb-$id.mp3"
}

# المشهد 1: غرفة + ساعة (0–16ث)، ثم هواء الفجر (16–25ث)
room 16 $T/r1.wav; air 9 $T/a1.wav
ffmpeg -loglevel error -y -i $T/r1.wav -i $T/ticks_slow.wav -i $T/ticks_fast.wav -filter_complex "[1]atrim=0:9,apad=whole_dur=16[s];[2]volume=1.2[f];[0][s][f]amix=3:normalize=0[r];[r][2:a]concat=n=1:v=0:a=1[x]" -map "[x]" $T/r1m.wav 2>/dev/null || \
ffmpeg -loglevel error -y -i $T/r1.wav -i $T/ticks_slow.wav -i $T/ticks_fast.wav -filter_complex "[1]atrim=0:9,apad=whole_dur=16[s];[0][s][2]amix=3:normalize=0" $T/r1m.wav
ffmpeg -loglevel error -y -i $T/r1m.wav -i $T/a1.wav -filter_complex "[0][1]acrossfade=d=1.2" $T/b1.wav
mixscene s1 $T/b1.wav

# المشهد 2: هواء خارجي ثم قاعة المسجد (16–25ث)
air 17 $T/a2.wav; hall 9 $T/h2.wav
ffmpeg -loglevel error -y -i $T/a2.wav -i $T/h2.wav -filter_complex "[0][1]acrossfade=d=1.0" $T/b2.wav
mixscene s2 $T/b2.wav "$(place door 0.6 0.15)" "$(place steps_out 2.5 0.18)" "$(place steps_out 9.5 0.18)" "$(place steps_hall 16.5 0.15)"

# المشهد 3: قاعة المسجد + تقليب صفحات
hall 30 $T/b3.wav; mixscene s3 $T/b3.wav "$(place pageturn 7.3 0.18)" "$(place pageturn_short 22.5 0.15)"
# المشهد 4: خارج / بيت / مدرسة / حي
air 35 $T/b4.wav; mixscene s4 $T/b4.wav "$(place steps_out 0.8 0.15)" "$(place steps_out 4.5 0.15)"
# المشهد 5 و6 و7: قاعة المسجد
hall 27 $T/b5.wav; mixscene s5 $T/b5.wav "$(place pageturn_short 1.0 0.15)"
air 12 $T/a6.wav; hall 13 $T/h6.wav
ffmpeg -loglevel error -y -i $T/a6.wav -i $T/h6.wav -filter_complex "[0][1]acrossfade=d=1.0" $T/b6.wav
mixscene s6 $T/b6.wav "$(place pageturn 13.5 0.15)"
hall 23 $T/b7.wav; mixscene s7 $T/b7.wav "$(place pageturn 9.4 0.21)"
rm -rf "$T"
