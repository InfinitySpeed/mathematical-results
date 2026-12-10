CXX ?= g++
CXXFLAGS ?= -O3 -march=native -std=c++17
CPPFLAGS ?=
all: solve baseline verify
solve: solve.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< -o $@
baseline: baseline.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
verify: verify.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
.PHONY: all
