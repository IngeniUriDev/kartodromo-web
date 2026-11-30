import styles from './KartTrackMap.module.css'

const trackSurface =
  'M 849 7 L 890 9 L 927 18 L 967 38 L 992 59 L 1027 113 L 1050 185 L 1083 210 L 1096 244 L 1098 266 L 1103 270 L 1098 284 L 1105 300 L 1105 433 L 999 574 L 979 593 L 948 611 L 889 625 L 843 624 L 799 617 L 463 522 L 142 425 L 95 400 L 64 371 L 39 336 L 18 293 L 12 258 L 15 228 L 23 197 L 41 164 L 75 130 L 150 92 L 224 79 L 611 38 Z M 862 51 L 542 90 L 527 98 L 517 110 L 509 128 L 508 147 L 512 160 L 532 183 L 564 193 L 601 178 L 633 153 L 661 139 L 817 96 L 873 90 L 904 99 L 929 117 L 951 156 L 955 190 L 948 223 L 919 262 L 892 278 L 844 283 L 710 261 L 680 278 L 667 300 L 665 316 L 669 332 L 680 348 L 703 360 L 748 363 L 866 352 L 893 358 L 919 372 L 935 386 L 948 406 L 959 447 L 951 488 L 932 518 L 906 538 L 879 547 L 844 547 L 804 535 L 639 475 L 601 449 L 553 396 L 526 385 L 497 390 L 472 416 L 467 447 L 480 475 L 496 485 L 602 512 L 734 556 L 839 579 L 885 580 L 932 569 L 958 554 L 980 531 L 990 516 L 998 490 L 1005 428 L 1008 234 L 998 158 L 983 118 L 949 78 L 905 56 Z M 451 97 L 402 105 L 419 144 L 421 180 L 406 217 L 391 237 L 378 246 L 342 259 L 297 256 L 267 240 L 236 206 L 224 199 L 178 196 L 159 206 L 139 234 L 136 263 L 146 291 L 171 313 L 213 318 L 277 284 L 312 281 L 332 285 L 356 297 L 396 329 L 438 345 L 533 343 L 557 348 L 586 367 L 612 400 L 638 422 L 666 440 L 711 457 L 846 502 L 878 500 L 899 486 L 907 474 L 913 447 L 906 425 L 887 405 L 848 397 L 738 407 L 685 402 L 660 389 L 640 369 L 629 348 L 624 324 L 625 289 L 637 258 L 658 235 L 683 222 L 707 217 L 733 218 L 851 241 L 867 239 L 890 228 L 911 194 L 907 165 L 892 145 L 872 135 L 850 133 L 701 170 L 655 189 L 594 229 L 571 236 L 548 236 L 515 226 L 478 196 L 463 156 L 471 99 Z M 323 114 L 168 132 L 119 153 L 81 185 L 62 221 L 57 270 L 73 312 L 110 361 L 169 392 L 300 429 L 321 426 L 343 409 L 354 390 L 356 371 L 349 349 L 332 332 L 297 323 L 223 359 L 173 360 L 143 347 L 115 323 L 100 298 L 91 259 L 94 220 L 112 187 L 142 163 L 182 148 L 219 151 L 246 162 L 292 204 L 313 215 L 337 214 L 356 205 L 366 196 L 373 180 L 371 145 L 350 121 Z M 399 377 L 388 415 L 367 448 L 429 465 L 425 428 L 436 390 Z M 1053 278 L 1052 315 L 1062 313 L 1066 320 L 1067 301 Z'

const kartMotionPath =
  'M 849 7 L 890 9 L 927 18 L 967 38 L 992 59 L 1027 113 L 1050 185 L 1083 210 L 1096 244 L 1098 266 L 1103 270 L 1098 284 L 1105 300 L 1105 433 L 999 574 L 979 593 L 948 611 L 889 625 L 843 624 L 799 617 L 463 522 L 142 425 L 95 400 L 64 371 L 39 336 L 18 293 L 12 258 L 15 228 L 23 197 L 41 164 L 75 130 L 150 92 L 224 79 L 611 38 Z'

export default function KartTrackMap() {
  return (
    <div className={styles.map} aria-hidden="true">
      <svg
        className={styles.track}
        viewBox="0 0 1105 653"
        preserveAspectRatio="xMidYMid meet"
      >
        <path
          d={trackSurface}
          className={styles.guide}
          fill="none"
          stroke="#278890"
          strokeOpacity="0.72"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={trackSurface}
          className={styles.highlight}
          pathLength="1"
          fill="none"
          stroke="#ff5a0a"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path id="kart-track-motion" d={kartMotionPath} fill="none" />
        <g className={styles.kart}>
          <animateMotion dur="14s" repeatCount="indefinite" rotate="auto">
            <mpath href="#kart-track-motion" />
          </animateMotion>
          <path
            d="M 0 -12 L 6 -5 L 7 7 L 4 11 L -4 11 L -7 7 L -6 -5 Z"
            fill="#f5f3ed"
            stroke="#ff5a0a"
            strokeWidth="2"
          />
          <path d="M -4 -3 L 4 -3 L 3 3 L -3 3 Z" fill="#ff5a0a" />
          <path d="M -9 -6 L -7 -6 L -7 -1 L -9 -1 Z M 7 -6 L 9 -6 L 9 -1 L 7 -1 Z M -9 5 L -7 5 L -7 10 L -9 10 Z M 7 5 L 9 5 L 9 10 L 7 10 Z" fill="#111318" />
        </g>
      </svg>
    </div>
  )
}
