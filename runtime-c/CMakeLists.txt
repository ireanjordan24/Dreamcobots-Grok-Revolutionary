cmake_minimum_required(VERSION 3.16)
project(dreamco_competition_c VERSION 0.1.0 LANGUAGES C)

set(CMAKE_C_STANDARD 11)
set(CMAKE_C_STANDARD_REQUIRED ON)
set(CMAKE_C_EXTENSIONS OFF)

add_library(dreamco_competition STATIC src/competition.c)
target_include_directories(dreamco_competition PUBLIC ${CMAKE_CURRENT_SOURCE_DIR}/include)

if(CMAKE_C_COMPILER_ID MATCHES "Clang|GNU")
  target_compile_options(dreamco_competition PRIVATE -Wall -Wextra -Wpedantic -Werror)
endif()

enable_testing()
add_executable(test_competition tests/test_competition.c)
target_link_libraries(test_competition PRIVATE dreamco_competition)
if(CMAKE_C_COMPILER_ID MATCHES "Clang|GNU")
  target_compile_options(test_competition PRIVATE -Wall -Wextra -Wpedantic -Werror -UNDEBUG)
endif()
add_test(NAME dreamco_competition_contract COMMAND test_competition)
