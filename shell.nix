let 
  nixpkgs = fetchTarball"https://github.com/NixOS/nixpkgs/tarball/nixos-24.05";
  pkgs = import nixpkgs {config = {}; overlays = [];};
in

pkgs.mkShellNoCC {
    packages = with pkgs;[
      nodejs
      tmux
    ];

    GREETINGS = "Hello, world";

    shellHook = "
      tmux new-session -s react_develoment 'nvim .'
    ";
  }

