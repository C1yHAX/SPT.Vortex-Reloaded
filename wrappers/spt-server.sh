#!/bin/sh
if [ -x "./SPT_Runtime/SPT.Server.Linux" ]; then
    ./SPT_Runtime/SPT.Server.Linux
elif [ -x "./SPT/SPT.Server.Linux" ]; then
    ./SPT/SPT.Server.Linux
else
    echo "SPT.Server.Linux not found in ./SPT_Runtime or ./SPT"
    exit 1
fi
exit
