CXX ?= g++
CXXFLAGS ?= -O3 -std=c++17 -Wall -Wextra -Wpedantic
.PHONY: all test clean
all: conway
conway: conway.cpp axis.hpp
	$(CXX) $(CXXFLAGS) $< -o $@
test: conway
	./conway selftest
	python3 test.py $(SAT)
clean:
	rm -f conway

# Optional persistent backend. Build upstream CaDiCaL first.
incremental: incremental.cpp
	$(CXX) $(CXXFLAGS) -I$(CADICAL)/src $< $(CADICAL)/build/libcadical.a -o $@
