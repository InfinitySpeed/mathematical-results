#!/bin/bash
set -euo pipefail
export P=$(pwd); EG=${EG_ROOT:-/tmp/eg-2147}
cd sms-pinned
mkdir -p "$P/obj"
export FLAGS="-std=c++20 -O3 -DNDEBUG -I$P/boost/usr/include -I$P/sms-pinned/cadical_sms/src"
inputs=( src/main.cpp src/minimalityCheckCommon.cpp src/sms.cpp src/graph.cpp src/useful.cpp src/options.cpp src/minimalityCheck.cpp src/minimalityCheckColex.cpp src/minimalityCheck_dir.cpp src/cubing.cpp src/qbf/universal.cpp src/qbf/universal2.cpp src/qbf/qcirParser.cpp src/graphPropagators/*.cpp )
printf '%s\0' "${inputs[@]}" | xargs -0 -P4 -n1 bash -c 'o="$P/obj/${0//\//_}.o"; g++ $FLAGS -c "$0" -o "$o"'
g++ "$P"/obj/*.o "$P/sms-pinned/cadical_sms/build/libcadical.a" "$EG/lib/libboost_program_options.so.1.83.0" -Wl,-rpath,"$EG/lib" -o "$P/smsg-global"
