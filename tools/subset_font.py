"""把游戏用的中文字体裁剪成只含实际出现过字符的子集。

用法：python tools/subset_font.py <工程目录> <输出 ttf>
依赖：pip install fonttools
"""

import os
import subprocess
import sys

EXTS = (".gd", ".json", ".tscn", ".godot", ".cfg")
SKIP_DIRS = {".godot", "build", ".git", "test-output"}


def collect_chars(project):
    chars = set()
    for root, dirs, files in os.walk(project):
        dirs[:] = [d for d in dirs if d not in SKIP_DIRS]
        for name in files:
            if not name.endswith(EXTS):
                continue
            try:
                with open(os.path.join(root, name), "r", encoding="utf-8", errors="ignore") as handle:
                    chars.update(handle.read())
            except OSError:
                pass
    # 运行时可能拼接/输入的字符：ASCII 可见字符、常见标点、数字
    chars.update(chr(code) for code in range(0x20, 0x7F))
    chars.update("　，。、：；！？（）【】「」『』…—－·×÷±≤≥°％＋－＝／＼")
    chars.update("０１２３４５６７８９")
    for blank in "\r\n\t":
        chars.discard(blank)
    return chars


def main():
    if len(sys.argv) < 3:
        print("usage: subset_font.py <project_dir> <output_ttf>")
        return 2
    project, output = sys.argv[1], sys.argv[2]
    source = os.path.join(project, "assets", "fonts", "NotoSansSC.ttf")
    chars_file = output + ".chars.txt"

    chars = collect_chars(project)
    with open(chars_file, "w", encoding="utf-8") as handle:
        handle.write("".join(sorted(chars)))
    print("unique chars:", len(chars))

    subprocess.run([
        sys.executable, "-m", "fontTools.subset", source,
        "--text-file=" + chars_file,
        "--output-file=" + output,
        "--layout-features=*",
        "--drop-tables+=DSIG",
        "--recalc-bounds",
    ], check=True)

    print("subset: %.2f MB" % (os.path.getsize(output) / 1024 / 1024))
    return 0


if __name__ == "__main__":
    sys.exit(main())
