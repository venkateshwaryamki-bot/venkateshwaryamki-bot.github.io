package io.github.venkateshwaryamkibot.dictum;

import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/** Port of core.js clean()/joinSegment(): raw speech-to-text -> tidy text. Keep the two in step. */
final class Cleanup {
    private Cleanup() {}

    private static final int CI = Pattern.CASE_INSENSITIVE;
    private static final Object[][] COMMANDS = {
        {Pattern.compile("\\s*\\b(?:new|next) paragraph\\b[,.]?\\s*", CI), "\n\n"},
        {Pattern.compile("\\s*\\b(?:new|next) line\\b[,.]?\\s*", CI), "\n"},
        {Pattern.compile("\\s*\\bbullet point\\b[,.]?\\s*", CI), "\n• "},
        {Pattern.compile("\\s*\\bquestion mark\\b", CI), "?"},
        {Pattern.compile("\\s*\\bexclamation (?:mark|point)\\b", CI), "!"},
        {Pattern.compile("\\s*\\bfull stop\\b", CI), "."},
        {Pattern.compile("\\s*\\bperiod\\b(?=\\s*(?:$|\\n))", CI), "."},
        {Pattern.compile("\\s*\\bcomma\\b", CI), ","},
        {Pattern.compile("\\s*\\bsemicolon\\b", CI), ";"},
        {Pattern.compile("\\s*\\bcolon\\b(?=\\s|$)", CI), ":"},
        {Pattern.compile("\\bopen (?:bracket|parenthesis|paren)\\s*", CI), "("},
        {Pattern.compile("\\s*\\bclose (?:bracket|parenthesis|paren)\\b", CI), ")"},
        {Pattern.compile("\\bopen quotes?\\s*", CI), "\""},
        {Pattern.compile("\\s*\\bclose quotes?\\b", CI), "\""},
        {Pattern.compile("\\s*\\bem dash\\b\\s*", CI), " — "},
        {Pattern.compile("\\bsmiley face\\b", CI), ":)"},
    };
    private static final Pattern FILLERS = Pattern.compile(
        "(?:,\\s*)?\\b(?:um+|uh+|uhm+|erm+|er|ah+|hmm+|mhm|mm+)\\b,?(?=\\s|$|[.!?])", CI);
    private static final Pattern SCRATCH = Pattern.compile("^\\s*(?:scratch that|delete that|undo that)\\s*[.!]?\\s*$", CI);

    static boolean isScratch(String raw) { return SCRATCH.matcher(raw).matches(); }

    static List<Object[]> parseDictionary(String text) {
        List<Object[]> out = new ArrayList<>();
        if (text == null) return out;
        for (String line : text.split("\n")) {
            String[] m = line.split("\\s*(?:=>|->|→)\\s*", 2);
            if (m.length == 2 && !m[0].trim().isEmpty()) {
                out.add(new Object[]{Pattern.compile("\\b" + Pattern.quote(m[0].trim()) + "\\b", CI),
                        m[1].trim().replace("\\n", "\n")});
            }
        }
        return out;
    }

    static String clean(String raw, boolean commands, boolean fillers, String dictionary) {
        String t = " " + (raw == null ? "" : raw) + " ";
        for (Object[] d : parseDictionary(dictionary))
            t = ((Pattern) d[0]).matcher(t).replaceAll(Matcher.quoteReplacement((String) d[1]));
        if (commands) for (Object[] c : COMMANDS)
            t = ((Pattern) c[0]).matcher(t).replaceAll(Matcher.quoteReplacement((String) c[1]));
        if (fillers) t = FILLERS.matcher(t).replaceAll(" ");
        return tidy(t);
    }

    static String tidy(String t) {
        t = t.trim()
            .replaceAll("[ \\t]+", " ")
            .replaceAll(" *\\n *", "\n")
            .replaceAll("\\s+([.,!?;:)])", "$1")
            .replaceAll("\\(\\s+", "(")
            .replaceAll("([,!?;])(?=[A-Za-z])", "$1 ")
            .replaceAll("[.,]+([?!])", "$1")
            .replaceAll("([?!])\\1+", "$1")
            .replaceAll("([.!?])[.,]+", "$1")
            .replaceAll(",([.!?])", "$1")
            .replaceAll("\\bi\\b(?!\\.)", "I");
        Matcher im = Pattern.compile("\\bi'(m|ve|ll|d)\\b", CI).matcher(t);
        StringBuffer sb = new StringBuffer();
        while (im.find()) im.appendReplacement(sb, "I'" + im.group(1).toLowerCase());
        im.appendTail(sb);
        t = sb.toString();
        Matcher cap = Pattern.compile("(^(?:• )?|[.!?]\\s+|\\n\\s*(?:• )?)([a-z])").matcher(t);
        sb = new StringBuffer();
        while (cap.find()) cap.appendReplacement(sb, Matcher.quoteReplacement(cap.group(1) + cap.group(2).toUpperCase()));
        cap.appendTail(sb);
        return sb.toString().replaceAll("\\n{3,}", "\n\n").trim();
    }

    /** Spacing and sentence case for a segment inserted after {@code before}. */
    static String joinSegment(String before, String seg) {
        if (seg == null || seg.isEmpty()) return "";
        if (before == null) before = "";
        String prev = before.replaceAll("[ \\t]+$", "");
        boolean startsSentence = prev.isEmpty() || Pattern.compile("(?:[.!?]\\s*|\\n\\s*|•\\s*)$").matcher(prev).find();
        if (startsSentence) seg = Character.toUpperCase(seg.charAt(0)) + seg.substring(1);
        else if (seg.matches("^[A-Z][a-z][\\s\\S]*") && !seg.matches("^(I|I'\\w+)\\b[\\s\\S]*"))
            seg = Character.toLowerCase(seg.charAt(0)) + seg.substring(1);
        boolean needsSpace = !before.isEmpty() && !before.matches("[\\s\\S]*[\\s(\"“]$") && !seg.matches("^[.,!?;:)\\n][\\s\\S]*");
        return (needsSpace ? " " : "") + seg;
    }
}
