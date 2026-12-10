CXX ?= g++
CXXFLAGS ?= -O3 -march=native -std=c++17
CPPFLAGS ?=
all: solve baseline verify
solve: solve.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< -o $@
baseline: baseline.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
verify: verify.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< -o $@
.PHONY: all
proof-guided: force expand repair slack-probe
force: force.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
expand: expand.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
repair: repair.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
.PHONY: proof-guided

solve-compact: solve-compact.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) -fopenmp $< -o $@

slack-probe: slack-probe.cpp
	$(CXX) $(CPPFLAGS) $(CXXFLAGS) $< -o $@
